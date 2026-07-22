'use server';

import { auth } from '@/auth';
import dbConnect from '@/lib/mongoose';
import Comment from '@/models/Comment';
import Post from '@/models/Post';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';
import { sendEmail, EMAIL_TEMPLATES } from '@/lib/email';

export async function addComment(postId: string, content: string) {
    const session = await auth();
    if (!session?.user) throw new Error('Unauthorized');

    await dbConnect();
    // @ts-ignore
    const user = await User.findOne({ npi: session.user.npi });
    if (!user) throw new Error('User not found');

    try {
        const comment = await Comment.create({
            content,
            post: postId,
            author: user._id,
        });

        // Email Notification Logic
        // 1. Fetch Post Author
        const post = await Post.findById(postId).populate('author');
        if (post && post.author) {
            const author = post.author;
            // Check if author is not the commenter (don't email yourself)
            if (author._id.toString() !== user._id.toString()) {
                // Check settings (default to true if undefined)
                const shouldEmail = author.emailSettings?.replies !== false;
                
                if (shouldEmail && author.email) { // Ensure author has email (schema implies they might not if early auth, but new auth has params)
                    // Construct email
                     await sendEmail({
                        to: author.email, // We need to ensure User model has email field populated
                        subject: 'New Reply to your post on Echo',
                        html: EMAIL_TEMPLATES.newReply(
                            user.firstName, 
                            post.content.substring(0, 50) + '...', 
                            content, 
                            `${process.env.AUTH_TRUST_HOST}/hearth` 
                        )
                    });
                }
            }
        }

        revalidatePath('/hearth');
        return { success: true };
    } catch (e: any) {
        return { success: false, error: e.message };
    }
}

export async function getComments(postId: string) {
    await dbConnect();
    const comments = await Comment.find({ post: postId })
        .sort({ createdAt: 1 }) // Oldest first for comments usually
        .populate('author', 'firstName lastName taxonomy verified')
        .lean();
    
    // Anonymity check? 
    // Usually comments are not anonymous unless specified, but let's assume public for now
    // Or we should respect post anonymity? Logic TBD. For now, show names.
    
    return JSON.parse(JSON.stringify(comments));
}
