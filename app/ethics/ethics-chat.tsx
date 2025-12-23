'use client';

import React, { useState } from 'react';
import { Heading, HeadingLevel } from 'baseui/heading';
import { Button } from 'baseui/button';
import { Input } from 'baseui/input';
import { askEthicsBot } from '@/app/actions/ethics';

export default function EthicsChat() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query) return;
    setLoading(true);
    const res = await askEthicsBot(query);
    setResponse(res);
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
        <HeadingLevel><Heading>Ethics Bot</Heading></HeadingLevel>
        <p>Get quick guidance on common ethical dilemmas (ACA/NASW based).</p>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
            <Input value={query} onChange={e => setQuery(e.currentTarget.value)} placeholder="e.g. Can I accept a gift?" />
            <Button onClick={handleAsk} isLoading={loading}>Ask</Button>
        </div>

        {response && (
            <div style={{ border: '1px solid #eee', borderRadius: '8px', padding: '24px', backgroundColor: 'white' }}>
                    {response.found ? (
                        <>
                            <h3 style={{ marginTop: 0 }}>{response.code}</h3>
                            <p><strong>Summary:</strong> {response.summary}</p>
                            <div style={{ background: '#f0f8ff', padding: '12px', borderRadius: '8px' }}>
                                <strong>Guidance:</strong> {response.guidance}
                            </div>
                        </>
                    ) : (
                        <p>{response.guidance}</p>
                    )}
            </div>
        )}
    </div>
  );
}
