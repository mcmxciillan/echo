'use client';

import React, { useState } from 'react';
import { Heading, HeadingLevel } from 'baseui/heading';
import { Select } from 'baseui/select';

const CRISIS_DATA: Record<string, any[]> = {
    'California': [
        { name: 'CAL-HOPE', phone: '833-317-HOPE', desc: 'Emotional support for CA residents.' },
        { name: 'Mobile Crisis (LA County)', phone: '800-854-7771', desc: 'Emergency psychiatric response.' },
        { name: 'Involuntary Hold Criteria', desc: 'WIC 5150: Danger to Self, Danger to Others, Gravely Disabled.' }
    ],
    'New York': [
        { name: 'NYC Well', phone: '1-888-NYC-WELL', desc: 'Free, confidential mental health support.' },
        { name: 'Mobile Crisis (NYC)', phone: '988', desc: 'Call 988 for mobile crisis teams.' }
    ],
    'Texas': [
        { name: 'Texas Health & Human Services', phone: '800-252-8154', desc: 'Mental health and substance use.' }
    ]
};

export default function CrisisLocator() {
  const [state, setState] = useState([]);

  // @ts-ignore
  const resources = state[0] ? CRISIS_DATA[state[0].id] : [];

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
        <HeadingLevel><Heading>Crisis Locator</Heading></HeadingLevel>
        <p>Find local emergency resources and hold criteria.</p>

        <div style={{ marginBottom: '32px' }}>
             <Select
                options={Object.keys(CRISIS_DATA).map(k => ({ id: k, label: k }))}
                value={state}
                // @ts-ignore
                onChange={params => setState(params.value)}
                placeholder="Select State"
             />
        </div>

        {resources && resources.map((res, i) => (
             <div key={i} style={{ border: '1px solid #eee', borderRadius: '8px', padding: '24px', backgroundColor: 'white', marginBottom: '12px', borderLeft: '4px solid #D93025' }}>
                     <h3 style={{ margin: '0 0 8px 0' }}>{res.name}</h3>
                     {res.phone && <h2 style={{ margin: '0 0 8px 0', color: '#276EF1' }}>{res.phone}</h2>}
                     <p>{res.desc}</p>
             </div>
        ))}

        <div style={{ marginTop: '40px', background: '#333', color: 'white', padding: '24px', borderRadius: '8px' }}>
                <h3 style={{ color: 'white' }}>National Suicide Prevention Lifeline</h3>
                <h1 style={{ color: 'white', fontSize: '64px', margin: '16px 0' }}>988</h1>
                <p>Available 24/7 anywhere in the US.</p>
        </div>
    </div>
  );
}
