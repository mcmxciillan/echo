'use client';

import React, { useState } from 'react';
import useSWRInfinite from 'swr/infinite';
import PostComposer from '@/components/feed/PostComposer';
import PostCard from '@/components/feed/PostCard';
import { Heading, HeadingLevel } from 'baseui/heading';
import { Button } from 'baseui/button';
import { Spinner } from 'baseui/spinner';
import GroupCreationModal from '@/components/feed/GroupCreationModal';
import GroupMembersModal from '@/components/feed/GroupMembersModal';
import WellnessWidget from '@/components/wellness/WellnessWidget';

// Fetcher for SWR
const fetcher = (url: string) => fetch(url).then(r => r.json());

// ... imports
import { Input } from 'baseui/input';

export default function HearthFeed({ initialPosts = [], groups = [], currentUser, wellnessStatus }: { initialPosts?: any[], groups?: any[], currentUser?: any, wellnessStatus?: any }) {
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<any>(null);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);

  // Search State
  const [search, setSearch] = useState('');
  
  // Custom debounce logic
  const [debouncedSearch, setDebouncedSearch] = useState('');
  
  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  // Infinite Scroll Logic
  const getKey = (pageIndex: number, previousPageData: any) => {
      if (previousPageData && !previousPageData.data.length) return null; // reached end
      // page is 1-based index in our API
      const searchParam = debouncedSearch ? `&search=${encodeURIComponent(debouncedSearch)}` : '';
      return `/api/posts?page=${pageIndex + 1}&limit=5${searchParam}`; 
  };

  const { data, size, setSize, isLoading, isValidating } = useSWRInfinite(getKey, fetcher, {
       fallbackData: initialPosts.length > 0 ? [{ data: initialPosts, meta: { hasMore: true } }] : undefined,
       // Refresh interval/revalidation strategies can be tuned here
  });

  const posts = data ? data.map(page => page.data).flat() : [];
  const isEmpty = data?.[0]?.data?.length === 0;
  const isReachingEnd = isEmpty || (data && data[data.length - 1]?.data?.length < 5);
  const isRefreshing = isValidating && data && data.length === size;

  const openMemberModal = (group: any) => {
      setSelectedGroup(group);
      setIsMemberModalOpen(true);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <WellnessWidget hasTrackedToday={wellnessStatus?.hasTrackedToday} initialQuietMode={wellnessStatus?.quietMode} />
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <HeadingLevel>
            <Heading>The Hearth</Heading>
        </HeadingLevel>
        <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ width: '250px' }}>
                <Input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search posts..."
                    size="compact"
                    clearable
                />
            </div>
            <Button onClick={() => setIsGroupModalOpen(true)} size="compact" kind="secondary">+ Create Group</Button>
        </div>
      </div>
      
      {/* Groups List */}
      {groups.length > 0 && (
          <div style={{ marginBottom: '30px', display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '10px' }}>
              {groups.map((group: any) => (
                  <div key={group._id} style={{ minWidth: '200px', border: '1px solid #eee', borderRadius: '8px', padding: '12px', backgroundColor: 'white' }}>
                      <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{group.name}</div>
                      <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>{group.privacy}</div>
                      <Button size="compact" kind="tertiary" onClick={() => openMemberModal(group)}>
                          {group.privacy === 'Private' ? 'Manage/Join' : 'View'}
                      </Button>
                  </div>
              ))}
          </div>
      )}
      
      <GroupCreationModal isOpen={isGroupModalOpen} onClose={() => setIsGroupModalOpen(false)} />
      <GroupMembersModal 
        isOpen={isMemberModalOpen} 
        onClose={() => setIsMemberModalOpen(false)} 
        group={selectedGroup} 
        currentUser={currentUser} 
      />
      
      <PostComposer />

      <div style={{ marginTop: '24px' }}>
        {posts.map((post: any) => (
            <PostCard key={post._id} post={post} />
        ))}
        {isEmpty && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
                No posts yet. Be the first to share!
            </div>
        )}
        
        {/* Load More Trigger */}
        <div style={{ textAlign: 'center', marginTop: '20px', padding: '20px' }}>
             {!isReachingEnd ? (
                 <Button 
                    isLoading={isLoading} 
                    kind="secondary" 
                    onClick={() => setSize(size + 1)}
                 >
                    Load More
                 </Button>
             ) : (
                 <p style={{ color: '#888' }}>You&apos;re all caught up!</p>
             )}
        </div>
      </div>
    </div>
  );
}
