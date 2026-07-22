'use client';

import React, { useState } from 'react';
import { Card, StyledBody } from 'baseui/card';
import { Slider } from 'baseui/slider';
import { Button, SIZE } from 'baseui/button';
import { HeadingLevel, Heading } from 'baseui/heading';
import { Checkbox } from 'baseui/checkbox';
import { logDailyWellness, toggleQuietMode } from '@/app/actions/wellness';
import { useSnackbar } from 'baseui/snackbar';

interface WellnessWidgetProps {
  initialQuietMode: boolean;
  hasTrackedToday: boolean;
}

export default function WellnessWidget({ initialQuietMode, hasTrackedToday }: WellnessWidgetProps) {
  const [score, setScore] = useState([7]);
  const [quietMode, setQuietMode] = useState(initialQuietMode);
  const [tracked, setTracked] = useState(hasTrackedToday);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { enqueue } = useSnackbar();

  const handleLog = async () => {
      setIsSubmitting(true);
      try {
          const mood = score[0] > 7 ? 'Energetic' : score[0] > 4 ? 'Neutral' : 'Drained';
          await logDailyWellness(score[0], mood);
          setTracked(true);
          enqueue({ message: 'Wellness check-in logged. Take care of yourself.' });
      } catch (e) {
          enqueue({ message: 'Failed to log wellness.' });
      } finally {
          setIsSubmitting(false);
      }
  };

  const handleQuietMode = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const checked = e.target.checked;
      setQuietMode(checked);
      try {
          await toggleQuietMode(checked);
          enqueue({ message: checked ? 'Quiet Mode Enabled. Notifications silenced.' : 'Quiet Mode Disabled.' });
      } catch (e) {
          setQuietMode(!checked); // Revert
          enqueue({ message: 'Failed to toggle Quiet Mode.' });
      }
  };

  return (
    <Card overrides={{ Root: { style: { marginBottom: '24px', border: '1px solid #e0e0e0', boxShadow: 'none' } } }}>
      <StyledBody>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
             <HeadingLevel>
                <Heading style={{ fileSize: '18px', margin: 0 }}>🧠 Pulse Check</Heading>
             </HeadingLevel>
             <Checkbox
                checked={quietMode}
                onChange={handleQuietMode}
                labelPlacement="left"
             >
                 Quiet Mode
             </Checkbox>
        </div>

        {!tracked ? (
            <>
                <p style={{ marginBottom: '8px', color: '#666' }}>How is your battery level today?</p>
                <div style={{ padding: '0 16px', marginBottom: '16px' }}>
                    <Slider
                        value={score}
                        onChange={({ value }) => value && setScore(value)}
                        min={1}
                        max={10}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px', fontSize: '12px', color: '#999' }}>
                         <span>Drained (1)</span>
                         <span>Balanced (5)</span>
                         <span>Full (10)</span>
                    </div>
                </div>
                <Button 
                    onClick={handleLog} 
                    isLoading={isSubmitting} 
                    size={SIZE.compact}
                    style={{ width: '100%' }}
                >
                    Log Check-in
                </Button>
            </>
        ) : (
             <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
                 <p style={{ color: '#444' }}>✅ You've checked in today.</p>
                 <p style={{ fontSize: '12px', color: '#888' }}>Remember to take breaks between sessions.</p>
             </div>
        )}
      </StyledBody>
    </Card>
  );
}
