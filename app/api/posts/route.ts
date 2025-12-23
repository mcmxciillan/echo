import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongoose';
import Post from '@/models/Post';
import User from '@/models/User';

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    await dbConnect();
    
    // Ensure User model is loaded for population
    // In dev hot reload, sometimes models drop if not explicitly imported/used
    const _User = User; 

    try {
        const posts = await Post.find({})
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .populate('author', 'firstName lastName taxonomy verified')
            .lean();

        const cleanPosts = posts.map((post: any) => {
            if (post.isAnonymous && post.author) {
                 post.author = {
                     _id: post.author._id,
                     firstName: 'Anonymous',
                     lastName: '',
                     taxonomy: post.author.taxonomy,
                     verified: post.author.verified
                 };
            }
            return post;
        });

        // Check if there are more
        const total = await Post.countDocuments({});
        const hasMore = skip + limit < total;

        return NextResponse.json({ 
            data: JSON.parse(JSON.stringify(cleanPosts)),
            meta: { hasMore, total, page, limit } 
        });
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
