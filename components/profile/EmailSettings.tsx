'use client';

import React, { useState } from 'react';
import { Checkbox } from 'baseui/checkbox';
import { Heading, HeadingLevel } from 'baseui/heading';
import { Button } from 'baseui/button';
import { useSnackbar } from 'baseui/snackbar';
import { updateEmailSettings } from '@/app/actions/settings';

interface EmailSettingsProps {
    initialSettings: {
        replies: boolean;
        messages: boolean;
    };
}

export default function EmailSettings({ initialSettings }: EmailSettingsProps) {
    const [settings, setSettings] = useState(initialSettings);
    const [isSaving, setIsSaving] = useState(false);
    const { enqueue } = useSnackbar();

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const result = await updateEmailSettings(settings);
            if (result.success) {
                enqueue({ message: 'Settings saved.' });
            } else {
                enqueue({ message: 'Failed to save settings.' });
            }
        } catch (e) {
            enqueue({ message: 'Error saving settings.' });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div style={{ marginTop: '24px', border: '1px solid #eee', borderRadius: '8px', padding: '24px', backgroundColor: 'white' }}>
            <HeadingLevel>
                <Heading style={{ fontSize: '18px', margin: '0 0 16px 0' }}>Notification Preferences</Heading>
            </HeadingLevel>
            
            <div style={{ marginBottom: '16px' }}>
                <Checkbox
                    checked={settings.replies}
                    onChange={e => setSettings({ ...settings, replies: e.currentTarget.checked })}
                    labelPlacement="right"
                >
                    Email me when someone replies to my post
                </Checkbox>
            </div>
            
            <div style={{ marginBottom: '24px' }}>
                <Checkbox
                    checked={settings.messages}
                    onChange={e => setSettings({ ...settings, messages: e.currentTarget.checked })}
                    labelPlacement="right"
                >
                    Email me when I receive a direct message
                </Checkbox>
            </div>

            <Button onClick={handleSave} isLoading={isSaving} size="compact">
                Save Preferences
            </Button>
        </div>
    );
}
