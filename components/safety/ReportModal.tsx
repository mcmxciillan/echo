'use client';

import React, { useState } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter, ModalButton, ROLE } from 'baseui/modal';
import { Select } from 'baseui/select';
import { Textarea } from 'baseui/textarea';
import { reportContent } from '@/app/actions/safety';
import { useSnackbar } from 'baseui/snackbar';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetId: string;
  targetType: 'Post' | 'User' | 'Comment';
}

export default function ReportModal({ isOpen, onClose, targetId, targetType }: ReportModalProps) {
  const [reason, setReason] = useState<any[]>([]);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { enqueue } = useSnackbar();

  const handleSubmit = async () => {
    // @ts-ignore
    if (!reason[0]) return;
    setIsSubmitting(true);
    try {
      // @ts-ignore
      await reportContent(targetId, targetType, reason[0].id, description);
      enqueue({ message: 'Report submitted. Thank you for keeping the community safe.' });
      onClose();
    } catch (e) {
      console.error(e);
      enqueue({ message: 'Failed to submit report. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal onClose={onClose} isOpen={isOpen} role={ROLE.dialog}>
      <ModalHeader>Report Content</ModalHeader>
      <ModalBody>
        <div style={{ marginBottom: '16px' }}>
            <p>Why are you reporting this?</p>
            <Select
                options={[
                    { id: 'Harassment', label: 'Harassment or Bullying' },
                    { id: 'PHI', label: 'Potential PHI Violation' },
                    { id: 'Unprofessional', label: 'Unprofessional Conduct' },
                    { id: 'Spam', label: 'Spam or Solicitation' },
                    { id: 'Other', label: 'Other' },
                ]}
                value={reason}
                onChange={params => setReason(params.value as any)}
                placeholder="Select a reason"
            />
        </div>
        <div>
            <p>Additional Details (Optional)</p>
            <Textarea
                value={description}
                onChange={e => setDescription(e.currentTarget.value)}
                placeholder="Please provide context..."
            />
        </div>
      </ModalBody>
      <ModalFooter>
        <ModalButton kind="tertiary" onClick={onClose}>Cancel</ModalButton>
        <ModalButton onClick={handleSubmit} isLoading={isSubmitting}>Submit Report</ModalButton>
      </ModalFooter>
    </Modal>
  );
}
