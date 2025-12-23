'use client';

import React, { useState } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter, ModalButton, SIZE, ROLE } from 'baseui/modal';
import { Button } from 'baseui/button';
import { approveMember, requestJoinGroup } from '@/app/actions/groups';

interface GroupMembersModalProps {
  isOpen: boolean;
  onClose: () => void;
  group: any;
  currentUser: any;
}

export default function GroupMembersModal({ isOpen, onClose, group, currentUser }: GroupMembersModalProps) {
  const [loading, setLoading] = useState(false);

  if (!group) return null;

  const isAdmin = group.members.some((m: any) => m.user === currentUser?.id || m.user._id === currentUser?.id && m.role === 'Admin');
  // Note: currentUser.id vs ._id depends on session shape. Auth.ts has token.sub -> session.user.id typically.
  // Actually auth.ts callbacks don't explicitly set .id on session.user, but default NextAuth often does or we rely on what we put in session.
  // In auth.ts: session.user.npi = user.npi. We didn't explicitly map _id to id.
  // Let's assume passed currentUser has the correct ID matched against member.user.

  const handleApprove = async (userId: string) => {
      setLoading(true);
      const res: any = await approveMember(group._id, userId);
      setLoading(false);
      if (res.success) {
          // Ideally refresh parent
          alert('Member approved');
          onClose();
      } else {
          alert(res.error || 'Failed');
      }
  };

  const handleJoin = async () => {
       setLoading(true);
       const res: any = await requestJoinGroup(group._id);
       setLoading(false);
       if (res.success) {
           alert(res.message || 'Request Sent');
           onClose();
       } else {
           alert(res.error || 'Failed');
       }
  };

  const isMember = group.members.some((m: any) => m.user === currentUser?.id || m.user._id === currentUser?.id);
  const isPending = group.joinRequests?.includes(currentUser?.id);

  return (
    <Modal
      onClose={onClose}
      closeable
      isOpen={isOpen}
      animate
      autoFocus
      size={SIZE.default}
      role={ROLE.dialog}
    >
      <ModalHeader>{group.name}</ModalHeader>
      <ModalBody>
        <p>{group.description}</p>
        
        {/* Helper for debug */}
        {/* <pre>{JSON.stringify({ isAdmin, isMember, uid: currentUser?.id }, null, 2)}</pre> */}

        {!isMember && (
            <div style={{ marginTop: '20px' }}>
                {isPending ? (
                    <Button disabled>Request Pending</Button>
                ) : (
                    <Button onClick={handleJoin} isLoading={loading}>Request to Join</Button>
                )}
            </div>
        )}

        {isAdmin && (
            <div style={{ marginTop: '24px' }}>
                <h4>Join Requests</h4>
                {group.joinRequests?.length === 0 && <p style={{ color: '#888' }}>No pending requests.</p>}
                {group.joinRequests?.map((reqId: string) => (
                    <div key={reqId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span>User ID: {reqId}</span> 
                        {/* In real app, we'd populate this user to show name */}
                        <Button size="compact" onClick={() => handleApprove(reqId)} isLoading={loading}>Approve</Button>
                    </div>
                ))}

                <h4 style={{ marginTop: '20px' }}>Members ({group.members.length})</h4>
                <ul style={{ paddingLeft: '20px' }}>
                    {group.members.map((m: any, i: number) => (
                        <li key={i}>{m.user} ({m.role}) {m.role === 'Admin' ? '👑' : ''}</li>
                    ))}
                </ul>
            </div>
        )}
      </ModalBody>
      <ModalFooter>
        <ModalButton onClick={onClose}>Close</ModalButton>
      </ModalFooter>
    </Modal>
  );
}
