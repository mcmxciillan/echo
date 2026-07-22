'use client';

import { Heading, HeadingLevel } from 'baseui/heading';
import { ParagraphMedium } from 'baseui/typography';
import { Tag, KIND } from 'baseui/tag';
import MfaSetup from './mfa-setup';
import EmailSettings from '@/components/profile/EmailSettings';

interface ProfileViewProps {
  user: {
    name?: string | null;
    email?: string | null;
    npi?: string;
    taxonomy?: string;
    role?: string;
    verified?: boolean;
    mfaEnabled?: boolean;
    emailSettings?: {
        replies: boolean;
        messages: boolean;
    };
  };
}

export default function ProfileView({ user }: ProfileViewProps) {
  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <HeadingLevel>
        <Heading>Professional Profile</Heading>
      </HeadingLevel>

      <div style={{ border: '1px solid #eee', borderRadius: '8px', padding: '24px', backgroundColor: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
             <HeadingLevel>
                <Heading style={{fontSize: '24px', margin: 0}}>{user.name || 'Clinician'}</Heading>
             </HeadingLevel>
             {user.verified ? (
                 <Tag closeable={false} kind={KIND.positive}>Verified Provider</Tag>
             ) : (
                 <Tag closeable={false} kind={KIND.warning} >Verification Pending</Tag>
             )}
          </div>

          <ParagraphMedium><strong>Email:</strong> {user.email}</ParagraphMedium>
          <ParagraphMedium><strong>NPI:</strong> {user.npi}</ParagraphMedium>
          <ParagraphMedium><strong>Taxonomy:</strong> {user.taxonomy}</ParagraphMedium>
          <ParagraphMedium><strong>Role:</strong> {user.role}</ParagraphMedium>
      </div>

      <MfaSetup isEnabled={user.mfaEnabled} />
      
      {user.emailSettings && (
          <EmailSettings initialSettings={user.emailSettings} />
      )}
    </div>
  );
}
