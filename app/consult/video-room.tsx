'use client';

import React, { useState, useEffect } from 'react';
import { Button } from 'baseui/button';
import { Modal, ModalHeader, ModalBody, ModalFooter, ModalButton, ROLE } from 'baseui/modal';

interface VideoRoomProps {
    isOpen: boolean;
    onClose: () => void;
    peerName?: string;
}

export default function VideoRoom({ isOpen, onClose, peerName = "Colleague" }: VideoRoomProps) {
    const [status, setStatus] = useState('Connecting...');
    const [micOn, setMicOn] = useState(true);
    const [camOn, setCamOn] = useState(true);

    useEffect(() => {
        if (isOpen) {
            // Simulate connection delay
            const timer = setTimeout(() => {
                setStatus('Connected');
            }, 1500);
            return () => clearTimeout(timer);
        } else {
            setStatus('Connecting...');
        }
    }, [isOpen]);

    return (
        <Modal
            onClose={onClose}
            isOpen={isOpen}
            role={ROLE.dialog}
            size="default"
        >
            <ModalHeader>Secure Consult: {peerName}</ModalHeader>
            <ModalBody>
                <div style={{ 
                    position: 'relative', 
                    width: '100%', 
                    height: '400px', 
                    backgroundColor: '#222', 
                    borderRadius: '8px',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                }}>
                    {/* Simulated Remote Stream */}
                    {status === 'Connected' ? (
                       <div style={{ textAlign: 'center' }}>
                           <div style={{ fontSize: '64px', marginBottom: '16px' }}>👤</div>
                           <div>{peerName}</div>
                           <div style={{ fontSize: '12px', color: '#aaa', marginTop: '8px' }}>
                               (Video stream would appear here via WebRTC)
                           </div>
                       </div>
                    ) : (
                        <div style={{ color: '#aaa' }}>Establishing secure connection...</div>
                    )}

                    {/* Simulated Local Stream */}
                    <div style={{
                        position: 'absolute',
                        bottom: '16px',
                        right: '16px',
                        width: '120px',
                        height: '90px',
                        backgroundColor: '#444',
                        borderRadius: '8px',
                        border: '2px solid #666',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px'
                    }}>
                        {camOn ? "You" : "Camera Off"}
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '16px' }}>
                    <Button 
                        kind={micOn ? "secondary" : "primary"} 
                        shape="circle"
                        onClick={() => setMicOn(!micOn)}
                    >
                        {micOn ? "🎤" : "🔇"}
                    </Button>
                    <Button 
                         kind={camOn ? "secondary" : "primary"}  
                         shape="circle"
                         onClick={() => setCamOn(!camOn)}
                    >
                        {camOn ? "📹" : "🚫"}
                    </Button>
                     <Button 
                         kind="primary" 
                         shape="circle"
                         onClick={onClose}
                         style={{ backgroundColor: '#e53935' }}
                    >
                        📞
                    </Button>
                </div>
            </ModalBody>
        </Modal>
    );
}
