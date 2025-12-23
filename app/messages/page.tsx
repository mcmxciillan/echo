'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { Heading, HeadingLevel } from 'baseui/heading';
import { getMessages, sendMessage } from '@/app/actions/messages';
import { Input } from 'baseui/input';
import { Button } from 'baseui/button';
import { useSearchParams } from 'next/navigation';

function MessagesContent() {
  const searchParams = useSearchParams();
  const recipientId = searchParams.get('to'); // Simple query param for MVP
  
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');

  // Polling for MVP
  useEffect(() => {
    if (!recipientId) return;
    const interval = setInterval(async () => {
        const msgs = await getMessages(recipientId);
        setMessages(msgs);
    }, 3000);
    return () => clearInterval(interval);
  }, [recipientId]);

  const handleSend = async () => {
    if (!recipientId || !input.trim()) return;
    await sendMessage(recipientId, input);
    setInput('');
    // Refresh immediately
    const msgs = await getMessages(recipientId);
    setMessages(msgs);
  };

  if (!recipientId) {
      return (
          <div style={{ padding: '40px' }}>
              <HeadingLevel><Heading>Messages</Heading></HeadingLevel>
              <p>Select a provider from the <a href="/consult">Specialty Matchmaker</a> to start a secure chat.</p>
          </div>
      );
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', height: '80vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', border: '1px solid #eee', marginTop: '20px', borderRadius: '8px' }}>
            {messages.map((m) => {
                // Determine if 'me' sent it. We don't have 'my' ID locally easily without prop drilling session.
                // Hack: We know recipientId is the OTHER person. So if sender === recipientId, it's them.
                const isMe = m.sender !== recipientId;
                return (
                    <div key={m._id} style={{ 
                        display: 'flex', 
                        justifyContent: isMe ? 'flex-end' : 'flex-start',
                        marginBottom: '8px' 
                    }}>
                        <div style={{ 
                            background: isMe ? '#4B2C5E' : '#eee', 
                            color: isMe ? 'white' : 'black',
                            padding: '8px 12px',
                            borderRadius: '12px',
                            maxWidth: '70%'
                        }}>
                            {m.content}
                        </div>
                    </div>
                );
            })}
        </div>
        <div style={{ padding: '20px', display: 'flex', gap: '8px' }}>
            <Input 
                value={input} 
                onChange={e => setInput(e.currentTarget.value)} 
                placeholder="Type a secure message..."
                onKeyDown={e => e.key === 'Enter' && handleSend()} 
            />
            <Button onClick={handleSend}>Send</Button>
        </div>
    </div>
  );
}

export default function MessagesPage() {
    return (
        <Suspense fallback={<div>Loading messages...</div>}>
            <MessagesContent />
        </Suspense>
    );
}
