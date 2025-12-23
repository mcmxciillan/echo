'use client';

import React, { useState } from 'react';
import { FormControl } from 'baseui/form-control';
import { Input } from 'baseui/input';
import { Button } from 'baseui/button';
import { searchProviders } from '@/app/actions/providers';
import { Tag, KIND } from 'baseui/tag';
import { ParagraphMedium, LabelSmall } from 'baseui/typography';

export default function SpecialtySearch() {
  const [taxonomy, setTaxonomy] = useState('');
  const [state, setState] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    setSearched(true);
    try {
        const data = await searchProviders({ taxonomy, state });
        setResults(data);
    } catch (e) {
        console.error(e);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', marginBottom: '24px' }}>
         <div style={{ flex: 1 }}>
            <FormControl label="Specialty / Taxonomy" caption="e.g. Social Worker, Psychologist">
                <Input value={taxonomy} onChange={e => setTaxonomy(e.currentTarget.value)} />
            </FormControl>
         </div>
         <div style={{ width: '100px' }}>
            <FormControl label="State" caption="e.g. CA">
                <Input value={state} onChange={e => setState(e.currentTarget.value)} />
            </FormControl>
         </div>
         <div style={{ marginBottom: '32px' }}>
            <Button onClick={handleSearch} isLoading={loading}>Match</Button>
         </div>
      </div>

      <div>
        {searched && results.length === 0 && <ParagraphMedium>No providers found matching criteria.</ParagraphMedium>}
        
        {results.map((provider) => (
             <div key={provider._id} style={{ marginBottom: '12px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: 'white', padding: '24px' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <ParagraphMedium style={{ margin: 0 }}><strong>{provider.firstName} {provider.lastName}</strong></ParagraphMedium>
                            <LabelSmall>{provider.taxonomy}</LabelSmall>
                            <LabelSmall color="gray">{provider.licenseState}</LabelSmall>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            {provider.verified && <Tag closeable={false} kind={KIND.positive}>Verified</Tag>}
                            <Button size="compact" kind="secondary" onClick={() => window.location.href = `/messages?to=${provider._id}`}>
                                Message
                            </Button>
                        </div>
                     </div>
             </div>
        ))}
      </div>
    </div>
  );
}
