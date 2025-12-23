'use client';

import React, { useState } from 'react';
import { Button, KIND, SIZE } from 'baseui/button';
import { ParagraphMedium, LabelSmall } from 'baseui/typography';
import { Tag, KIND as TagKIND } from 'baseui/tag';
import { toggleVibe } from '@/app/actions/posts';

interface PostProps {
  post: {
    _id: string;
    content: string;
    author: {
        firstName: string;
        lastName: string;
        taxonomy: string;
        verified: boolean;
    };
    isAnonymous: boolean;
    vibes: Record<string, string[]>; // Map converted to obj in JSON
    createdAt: string;
  };
}

export default function PostCard({ post }: PostProps) {
  // Optimistic UI could be added here, but for MVP just state
  const [vibes, setVibes] = useState(post.vibes || {});

  const handleVibe = async (vibe: string) => {
     await toggleVibe(post._id, vibe);
     // We should technically reload or update state from server return, 
     // but revalidatePath in action handles the page reload generally.
  }

  const getVibeCount = (vibe: string) => {
      // @ts-ignore
      return vibes[vibe] ? vibes[vibe].length : 0;
  }

  return (
    <div style={{ marginBottom: '16px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: 'white', overflow: 'hidden' }}>
      <div style={{ padding: '24px' }}>
        <div style={{ marginBottom: '8px', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>
            {post.isAnonymous ? (
                 <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <LabelSmall>Anonymous</LabelSmall>
                    <Tag closeable={false} kind={TagKIND.neutral}>{post.author.taxonomy}</Tag>
                 </div>
            ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <LabelSmall><strong>{post.author.firstName} {post.author.lastName}</strong></LabelSmall>
                    <LabelSmall color="gray">{post.author.taxonomy}</LabelSmall>
                    {post.author.verified && <Tag closeable={false} kind={TagKIND.positive}>Verified</Tag>}
                </div>
            )}
            <LabelSmall color="#888">{new Date(post.createdAt).toLocaleDateString()}</LabelSmall>
        </div>
        
        <ParagraphMedium>
          {post.content}
        </ParagraphMedium>
      </div>
      <div style={{ padding: '16px 24px', backgroundColor: '#f9f9f9', borderTop: '1px solid #eee' }}>
         <div style={{ display: 'flex', gap: '8px' }}>
            <Button kind={KIND.secondary} size={SIZE.compact} onClick={() => handleVibe('Validation')}>
                Validation ({getVibeCount('Validation')})
            </Button>
            <Button kind={KIND.secondary} size={SIZE.compact} onClick={() => handleVibe('Me Too')}>
                Me Too ({getVibeCount('Me Too')})
            </Button>
             <Button kind={KIND.secondary} size={SIZE.compact} onClick={() => handleVibe('Perspective')}>
                Perspective ({getVibeCount('Perspective')})
            </Button>
         </div>
      </div>
    </div>
  );
}
