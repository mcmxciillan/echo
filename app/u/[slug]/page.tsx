import React from 'react';
import { getPublicProfile } from '@/app/actions/public-profile'; // We need this action
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

// This is a server component
export default async function PublicProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const res = await getPublicProfile(slug);

  if (!res.success || !res.profile) {
    notFound();
  }

  const { profile } = res;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f7f7f7', display: 'flex', justifyContent: 'center', paddingTop: '60px' }}>
        <div style={{ 
            width: '100%', 
            maxWidth: '600px', 
            backgroundColor: 'white', 
            borderRadius: '16px', 
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            overflow: 'hidden',
            height: 'fit-content'
        }}>
            {/* Header / Cover */}
            <div style={{ height: '120px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}></div>
            
            <div style={{ padding: '0 32px 32px 32px', textAlign: 'center', marginTop: '-50px' }}>
                <div style={{ 
                    width: '100px', 
                    height: '100px', 
                    borderRadius: '50%', 
                    backgroundColor: '#eee', 
                    border: '4px solid white',
                    margin: '0 auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '32px',
                    fontWeight: 'bold',
                    color: '#555'
                }}>
                    {profile.firstName[0]}
                </div>
                
                <h1 style={{ margin: '16px 0 8px 0', fontSize: '24px' }}>{profile.firstName} {profile.lastName}, {profile.taxonomyCode || 'Therapist'}</h1>
                <p style={{ color: '#666', margin: '0' }}>{profile.practiceAddress?.state || 'Licensed Provider'}</p>

                <div style={{ margin: '24px 0', textAlign: 'left' }}>
                    <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '8px' }}>About Me</h3>
                    <p style={{ lineHeight: '1.6', color: '#444' }}>{profile.bio || "No bio available."}</p>
                </div>

                <div style={{ margin: '24px 0', textAlign: 'left' }}>
                    <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '8px' }}>Specialties</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {profile.specialties?.length ? profile.specialties.map((s: string) => (
                             <span key={s} style={{ 
                                 background: '#f0f4ff', 
                                 color: '#0056b3', 
                                 padding: '4px 12px', 
                                 borderRadius: '16px', 
                                 fontSize: '14px' 
                             }}>{s}</span>
                        )) : <span style={{ color: '#999' }}>None listed</span>}
                    </div>
                </div>

                 <div style={{ margin: '24px 0', textAlign: 'left' }}>
                    <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '8px' }}>Insurance Accepted</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {profile.insuranceAccepted?.length ? profile.insuranceAccepted.map((ins: string) => (
                             <span key={ins} style={{ 
                                 background: '#e8f5e9', 
                                 color: '#2e7d32', 
                                 padding: '4px 12px', 
                                 borderRadius: '4px', 
                                 fontSize: '14px' 
                             }}>{ins}</span>
                        )) : <span style={{ color: '#999' }}>Not specified</span>}
                    </div>
                </div>

                <div style={{ marginTop: '32px' }}>
                    <a href={`mailto:?subject=Inquiry from Echo Profile`} style={{
                        display: 'inline-block',
                        width: '100%',
                        padding: '12px',
                        backgroundColor: 'black',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '8px',
                        fontWeight: 'bold'
                    }}>
                        Contact Me
                    </a>
                </div>
            </div>
        </div>
    </div>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    // A quick fetch for metadata could go here, for now just static
    return {
        title: `Provider Profile | Echo`,
        description: 'View professional profile on Echo.'
    }
}
