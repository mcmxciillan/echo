'use client';

import React, { useState } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter, ModalButton, SIZE, ROLE } from 'baseui/modal';
import { Button } from 'baseui/button';
import { Input } from 'baseui/input';
import { Textarea } from 'baseui/textarea';
import { Checkbox, LABEL_PLACEMENT } from 'baseui/checkbox';
import { createGroup } from '@/app/actions/groups';

export default function GroupCreationModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    const res = await createGroup(name, description, isPrivate);
    setLoading(false);
    if (res.success) {
      onClose();
      // Ideally refresh the list
    } else {
      alert('Error creating group: ' + res.error);
    }
  };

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
      <ModalHeader>Create a New Group</ModalHeader>
      <ModalBody>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Input
                value={name}
                onChange={e => setName(e.currentTarget.value)}
                placeholder="Group Name (e.g. Seattle CBT)"
            />
            <Textarea
                value={description}
                onChange={e => setDescription(e.currentTarget.value)}
                placeholder="What is this group about?"
            />
            <Checkbox
                checked={isPrivate}
                onChange={e => setIsPrivate(e.currentTarget.checked)}
                labelPlacement={LABEL_PLACEMENT.right}
            >
                Private Group (Invite Only)
            </Checkbox>
            {isPrivate && (
                <p style={{ fontSize: '12px', color: '#666' }}>
                    Only members can see posts. You must approve join requests.
                </p>
            )}
        </div>
      </ModalBody>
      <ModalFooter>
        <ModalButton kind="tertiary" onClick={onClose}>Cancel</ModalButton>
        <ModalButton onClick={handleSubmit} isLoading={loading}>Create Group</ModalButton>
      </ModalFooter>
    </Modal>
  );
}
