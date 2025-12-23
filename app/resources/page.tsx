'use client';

import React, { useState, useEffect } from 'react';
import { Heading, HeadingLevel } from 'baseui/heading';
import { Button } from 'baseui/button';
import { Input } from 'baseui/input';
import { Select } from 'baseui/select';
import { Modal, ModalHeader, ModalBody, ModalFooter, ModalButton } from 'baseui/modal';
import { addResource, getResources } from '@/app/actions/resources';

export default function ResourceVault() {
  const [resources, setResources] = useState<any[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  
  // Form State
  const [title, setTitle] = useState('');
  const [type, setType] = useState([]);
  const [url, setUrl] = useState('');
  const [desc, setDesc] = useState('');

  const loadResources = async () => {
    const res = await getResources();
    setResources(res);
  };

  useEffect(() => {
    loadResources();
  }, []);

  const handleSubmit = async () => {
      // @ts-ignore
      await addResource(title, type[0].id, url, desc);
      setIsOpen(false);
      loadResources();
      // Reset form
      setTitle(''); setUrl(''); setDesc(''); setType([]);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <HeadingLevel>
            <Heading>Resource Vault</Heading>
          </HeadingLevel>
          <Button onClick={() => setIsOpen(true)}>Add Resource</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px', marginTop: '20px' }}>
        {resources.map((res) => (
             <div key={res._id} style={{ border: '1px solid #eee', borderRadius: '8px', padding: '16px', backgroundColor: 'white' }}>
                    <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ fontSize: '16px' }}>{res.title}</strong>
                        <span style={{ backgroundColor: '#eee', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>{res.type}</span>
                    </div>
                    <p style={{ fontSize: '14px', color: '#555', minHeight: '40px' }}>{res.description}</p>
                    <a href={res.url} target="_blank" rel="noopener noreferrer" style={{ color: 'blue', textDecoration: 'underline' }}>Access Resource</a>
                    <div style={{ marginTop: '12px', fontSize: '12px', color: '#888' }}>
                        Shared by {res.contributor.firstName}
                    </div>
             </div>
        ))}
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <ModalHeader>Share a Resource</ModalHeader>
        <ModalBody>
            <div style={{ marginBottom: '12px' }}><Input value={title} onChange={e => setTitle(e.currentTarget.value)} placeholder="Resource Title" /></div>
            <div style={{ marginBottom: '12px' }}>
                 <Select
                    options={[
                        { id: 'Worksheet', label: 'Worksheet' },
                        { id: 'Research', label: 'Research' },
                        { id: 'Form', label: 'Form' },
                        { id: 'Other', label: 'Other' },
                    ]}
                    value={type}
                    // @ts-ignore
                    onChange={params => setType(params.value)}
                    placeholder="Type"
                 />
            </div>
            <div style={{ marginBottom: '12px' }}><Input value={url} onChange={e => setUrl(e.currentTarget.value)} placeholder="URL (Google Drive, PDF, etc)" /></div>
            <div style={{ marginBottom: '12px' }}><Input value={desc} onChange={e => setDesc(e.currentTarget.value)} placeholder="Description" /></div>
        </ModalBody>
        <ModalFooter>
            <ModalButton kind="tertiary" onClick={() => setIsOpen(false)}>Cancel</ModalButton>
            <ModalButton onClick={handleSubmit}>Share</ModalButton>
        </ModalFooter>
      </Modal>
    </div>
  );
}
