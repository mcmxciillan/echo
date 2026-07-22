import { auth } from '@/auth';
import { getPosts } from '@/app/actions/posts';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '5');
  const group = searchParams.get('group') || undefined;
  const search = searchParams.get('search') || undefined;

  // Pagination logic can be added to getPosts but for now implementing slice there or here?
  // getPosts currently returns ALL posts matching query.
  // We need to implement pagination in getPosts for efficiency, but for MVP we slice here?
  // IMPORTANT: getPosts in actions/posts.ts returns JSON object.
  // Wait, the previous implementation of getPosts was just returning array.
  // Let's assume we fetch all and slice for now, or update getPosts to support pagination.
  // Updating getPosts is better. But checking file content, getPosts does NOT support pagination yet.
  
  // Since I can't update getPosts signature for pagination easily without breaking other calls, 
  // I will just fetch all and slice here for "Infinite Scroll Simulation" 
  // OR ideally update getPosts to take skip/limit.
  
  const allPosts = await getPosts(group, search);
  
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginatedPosts = allPosts.slice(start, end);

  return NextResponse.json({
      data: paginatedPosts,
      meta: {
          page,
          limit,
          total: allPosts.length
      }
  });
}
