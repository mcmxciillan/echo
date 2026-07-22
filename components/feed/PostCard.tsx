'use client';

import React, { useState } from 'react';
import { Button, KIND, SIZE } from 'baseui/button';
import { ParagraphMedium, LabelSmall } from 'baseui/typography';
import { Tag, KIND as TagKIND } from 'baseui/tag';
import { toggleVibe } from '@/app/actions/posts';
import { StatefulPopover, PLACEMENT } from 'baseui/popover';
import { StatefulMenu } from 'baseui/menu';
import ReportModal from '@/components/safety/ReportModal';
import PostComments from './PostComments';

interface PostProps {
  post: {
    _id: string;
    content: string;
    author: {
        _id: string;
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
  const [isReportOpen, setIsReportOpen] = useState(false);

  const handleVibe = async (vibe: string) => {
     await toggleVibe(post._id, vibe);
     // We should technically reload or update state from server return, 
     // but revalidatePath in action handles the page reload generally.
  }

  const getVibeCount = (vibe: string) => {
      // @ts-ignore
      return vibes[vibe] ? vibes[vibe].length : 0;
  }

  const handleMenuSelect = async (item: any) => {
      if (item.item.id === 'report') {
          setIsReportOpen(true);
      } else if (item.item.id === 'block') {
          if (confirm('Are you sure you want to block this user? You will no longer see their posts.')) {
             const { blockUser } = await import('@/app/actions/safety');
             await blockUser(post.author._id);
          }
      } else if (item.item.id === 'hide') {
          const { hidePost } = await import('@/app/actions/safety');
          await hidePost(post._id);
      }
  };

  return (
    <>
    <div style={{ marginBottom: '16px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: 'white', overflow: 'hidden' }}>
      <div style={{ padding: '24px' }}>
        <div style={{ marginBottom: '8px', borderBottom: '1px solid #eee', paddingBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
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
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <LabelSmall color="#888">{new Date(post.createdAt).toLocaleDateString()}</LabelSmall>
                <StatefulPopover
                    placement={PLACEMENT.bottomRight}
                    content={({ close }) => (
                        <StatefulMenu
                            items={[
                                { id: 'report', label: 'Report Post' },
                                { id: 'block', label: 'Block User' },
                                { id: 'hide', label: 'Hide Post' },
                            ]}
                            onItemSelect={(item) => {
                                handleMenuSelect(item);
                                close();
                            }}
                        />
                    )}
                >
                    <Button kind={KIND.tertiary} size={SIZE.mini}>
                        ...
                    </Button>
                </StatefulPopover>
            </div>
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
    {/* Comments Section */}
    <div style={{ marginTop: '-12px', marginBottom: '16px', border: '1px solid #eee', borderTop: 'none', borderRadius: '0 0 8px 8px', overflow: 'hidden' }}>
        <React.Suspense fallback={<div style={{padding: '24px'}}>Loading comments...</div>}>
            <PostComments postId={post._id} />
        </React.Suspense>
    </div>

    <ReportModal 
        isOpen={isReportOpen} 
        onClose={() => setIsReportOpen(false)} 
        targetId={post._id} 
        targetType="Post" 
    />
    </>
  );
}
