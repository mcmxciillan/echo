'use client';

import React, { useState } from 'react';
import { Tabs, Tab, FILL } from 'baseui/tabs-motion';
import { Heading, HeadingLevel } from 'baseui/heading';
import { Button } from 'baseui/button';
import ClinicalComposer from '@/components/consult/ClinicalComposer';
import SpecialtySearch from '@/components/consult/SpecialtySearch';
import PostCard from '@/components/feed/PostCard';
import VideoRoom from './video-room';

export default function ConsultView({ posts }: { posts: any[] }) {
  const [activeKey, setActiveKey] = useState('0');
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <HeadingLevel>
            <Heading>The Consult Wing</Heading>
          </HeadingLevel>
          {/* Video Consults Hidden for Beta */}
          {/* <Button onClick={() => setIsVideoOpen(true)} size="compact">📹 Start Video Consult</Button> */}
       </div>

       <VideoRoom isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />

      <div style={{ marginBottom: '20px' }}>
        <Tabs
            activeKey={activeKey}
            onChange={({ activeKey }) => setActiveKey(activeKey as string)}
            fill={FILL.fixed}
            activateOnFocus
        >
            <Tab title="Active Consults">
                <div style={{ paddingTop: '20px' }}>
                    <ClinicalComposer />
                    <div style={{ marginTop: '24px' }}>
                         <h4 style={{ color: '#666', marginBottom: '16px' }}>Recent Cases</h4>
                        {posts.filter((p: any) => p.type === 'Clinical').map((post: any) => (
                            <PostCard key={post._id} post={post} />
                        ))}
                    </div>
                </div>
            </Tab>
            <Tab title="Specialty Matchmaker">
                <div style={{ paddingTop: '20px' }}>
                    <SpecialtySearch />
                </div>
            </Tab>
        </Tabs>
      </div>
    </div>
  );
}
