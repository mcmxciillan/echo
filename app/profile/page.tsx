import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import ProfileView from './profile-view';

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  // @ts-ignore
  const { npi, taxonomy, role, verified } = session.user;

  return (
    <ProfileView user={{
      name: session.user.name,
      email: session.user.email,
      npi,
      taxonomy,
      role,
      verified,
      // @ts-ignore
      mfaEnabled: session.user.mfaEnabled,
      // @ts-ignore
      emailSettings: session.user.emailSettings || { replies: true, messages: true }
    }} />
  );
}
