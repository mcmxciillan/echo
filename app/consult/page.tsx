import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { getPosts } from '@/app/actions/posts';
import ConsultView from './consult-view';

// Force dynamic
export const dynamic = 'force-dynamic';

export default async function ConsultPage() {
  const session = await auth();
  if (!session?.user) {
    redirect('/login');
  }

  // Fetch all posts for now, filtering client side for MVP simple logic
  // Ideally, backend filtering `getPosts({ type: 'Clinical' })`
  const posts = await getPosts();

  return <ConsultView posts={posts} />;
}
