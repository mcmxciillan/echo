'use client';

import React, { useState, useEffect } from 'react';
import { FormControl } from 'baseui/form-control';
import { Input } from 'baseui/input';
import { Textarea } from 'baseui/textarea';
import { Button } from 'baseui/button';
import { Select } from 'baseui/select';
import { Banner, KIND } from 'baseui/banner';
import { checkPHI } from '@/lib/phi-guard';
import { createPost } from '@/app/actions/posts';

export default function ClinicalComposer({ onPostCreated }: { onPostCreated?: () => void }) {
  const [loading, setLoading] = useState(false);
  const [ageRange, setAgeRange] = useState([]);
  const [gender, setGender] = useState([]);
  const [problem, setProblem] = useState('');
  const [history, setHistory] = useState('');
  
  const [phiWarnings, setPhiWarnings] = useState<string[]>([]);

  // Validation Effect
  useEffect(() => {
     const checkText = `${problem} ${history}`;
     const result = checkPHI(checkText);
     if (result.hasPHI) {
         setPhiWarnings(result.matches);
     } else {
         setPhiWarnings([]);
     }
  }, [problem, history]);

  const handleSubmit = async () => {
    if (phiWarnings.length > 0) {
        alert('Please remove potential PHI before posting.');
        return;
    }
    
    // @ts-ignore
    if (!ageRange[0] || !gender[0] || !problem) {
        alert('Please fill in required fields');
        return;
    }

    setLoading(true);
    try {
        const content = `Clinical Case: ${problem}`; // Fallback content for listing view
        const result = await createPost({
            content,
            type: 'Clinical',
            isAnonymous: true, // Default to anonymous for safety
            clinicalFields: {
                // @ts-ignore
                ageRange: ageRange[0].id,
                // @ts-ignore
                gender: gender[0].id,
                presentingProblem: problem,
                history: history
            }
        });

        if (result.success) {
            setProblem('');
            setHistory('');
            setAgeRange([]);
            setGender([]);
            if(onPostCreated) onPostCreated();
        } else {
            alert(result.error);
        }
    } catch (e: any) {
        alert(e.message);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div style={{ marginBottom: '20px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: 'white', padding: '24px' }}>
        <h3 style={{ marginTop: 0 }}>New Case Consultation</h3>
        
        {phiWarnings.length > 0 && (
             <Banner kind={KIND.negative} title="Potential PHI Detected">
                We detected possible identifiers: {phiWarnings.join(', ')}. Please remove them to maintain HIPAA compliance.
             </Banner>
        )}

        <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
            <div style={{ flex: 1 }}>
                <FormControl label="Patient Age Range">
                    <Select
                        options={[
                            { id: 'Child (0-12)', label: 'Child (0-12)' },
                            { id: 'Adolescent (13-17)', label: 'Adolescent (13-17)' },
                            { id: 'Young Adult (18-25)', label: 'Young Adult (18-25)' },
                            { id: 'Adult (26-64)', label: 'Adult (26-64)' },
                            { id: 'Geriatric (65+)', label: 'Geriatric (65+)' },
                        ]}
                        value={ageRange}
                        // @ts-ignore
                        onChange={({ value }) => setAgeRange(value)}
                    />
                </FormControl>
            </div>
            <div style={{ flex: 1 }}>
                <FormControl label="Patient Gender">
                     <Select
                        options={[
                            { id: 'Male', label: 'Male' },
                            { id: 'Female', label: 'Female' },
                            { id: 'Non-Binary', label: 'Non-Binary' },
                            { id: 'Other', label: 'Other' },
                        ]}
                        value={gender}
                        // @ts-ignore
                        onChange={({ value }) => setGender(value)}
                    />
                </FormControl>
            </div>
        </div>

        <FormControl label="Presenting Clinical Problem">
            <Input
                value={problem}
                onChange={e => setProblem(e.currentTarget.value)}
                placeholder="Brief summary of the main issue..."
            />
        </FormControl>

        <FormControl label="Relevant History & Context">
            <Textarea
                value={history}
                onChange={e => setHistory(e.currentTarget.value)}
                placeholder="Background info. NO names, datesUrl, specific locations..."
                overrides={{ Root: { style: { minHeight: '120px' } } }}
            />
        </FormControl>

        <Button onClick={handleSubmit} isLoading={loading} disabled={phiWarnings.length > 0}>
            Post Case (De-identified)
        </Button>
    </div>
  );
}
