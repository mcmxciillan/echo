'use client';

import React, { useState } from 'react';
import { Textarea } from 'baseui/textarea';
import { Button } from 'baseui/button';
import { Checkbox, LABEL_PLACEMENT } from 'baseui/checkbox';
import { createPost } from '@/app/actions/posts';

export default function PostComposer({ onPostCreated }: { onPostCreated?: () => void }) {
  const [content, setContent] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setLoading(true);
    try {
        const result = await createPost({ 
            content, 
            isAnonymous 
        }); // global feed
        if (result.success) {
            setContent('');
            setIsAnonymous(false);
            if(onPostCreated) onPostCreated();
        } else {
            alert('Failed to post: ' + result.error);
        }
    } catch (e) {
        alert('Error posting');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div style={{ marginBottom: '20px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: 'white', padding: '24px' }}>
        <Textarea
          value={content}
          onChange={(e) => setContent(e.currentTarget.value)}
          placeholder="Share something with your peers..."
          overrides={{ Root: { style: { marginBottom: '12px', minHeight: '100px' } } }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Checkbox
            checked={isAnonymous}
            onChange={(e) => setIsAnonymous(e.currentTarget.checked)}
            labelPlacement={LABEL_PLACEMENT.right}
          >
            Post Anonymously
          </Checkbox>
          <Button onClick={handleSubmit} isLoading={loading}>
            Post
          </Button>
        </div>
    </div>
  );
}
