'use client';

import React, { useState } from 'react';
import useSWR from 'swr';
import { Button, KIND, SIZE } from 'baseui/button';
import { Textarea } from 'baseui/textarea';
import { LabelSmall, ParagraphSmall } from 'baseui/typography';
import { addComment } from '@/app/actions/comments';
import { useSnackbar } from 'baseui/snackbar';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function PostComments({ postId }: { postId: string }) {
  const { data: comments, mutate } = useSWR(`/api/comments?postId=${postId}`, fetcher);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { enqueue } = useSnackbar();

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setIsSubmitting(true);
    try {
        const result = await addComment(postId, content);
        if (result.success) {
            setContent('');
            mutate(); // Refresh comments
            enqueue({ message: 'Reply posted.' });
        } else {
            enqueue({ message: 'Failed to post reply.' });
        }
    } catch (e) {
        enqueue({ message: 'Error posting reply.' });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div style={{ padding: '0 24px 24px 24px', backgroundColor: '#f9f9f9', borderTop: '1px solid #eee' }}>
        {/* Comment List */}
        <div style={{ marginBottom: '16px' }}>
            {comments && comments.length > 0 ? (
                comments.map((comment: any) => (
                    <div key={comment._id} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #eee' }}>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'baseline', marginBottom: '4px' }}>
                            <LabelSmall><strong>{comment.author.firstName} {comment.author.lastName}</strong></LabelSmall>
                             <LabelSmall color="gray" style={{ fontSize: '10px' }}>{new Date(comment.createdAt).toLocaleDateString()}</LabelSmall>
                        </div>
                        <ParagraphSmall style={{ margin: 0 }}>{comment.content}</ParagraphSmall>
                    </div>
                ))
            ) : (
                <ParagraphSmall color="gray">No replies yet.</ParagraphSmall>
            )}
        </div>

        {/* Composer */}
        <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ flex: 1 }}>
                <Textarea
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    placeholder="Write a reply..."
                    size={SIZE.compact}
                    overrides={{
                        Root: { style: { minHeight: '36px' }}
                    }}
                />
            </div>
            <Button 
                onClick={handleSubmit} 
                isLoading={isSubmitting} 
                size={SIZE.compact}
                kind={KIND.secondary}
            >
                Reply
            </Button>
        </div>
    </div>
  );
}
