import { getComments } from '@/app/actions/comments';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const postId = searchParams.get('postId');

  if (!postId) {
      return NextResponse.json([]);
  }

  const comments = await getComments(postId);
  return NextResponse.json(comments);
}
