'use server';

import { auth } from '@/auth';
import dbConnect from '@/lib/mongoose';
import User from '@/models/User';
import Report from '@/models/Report';
import { revalidatePath } from 'next/cache';

export async function reportContent(targetId: string, targetType: 'Post' | 'User', reason: string, description: string) {
    const session = await auth();
    if (!session?.user) throw new Error('Unauthorized');

    await dbConnect();
    // @ts-ignore
    const user = await User.findOne({ npi: session.user.npi });
    if (!user) throw new Error('User not found');

    await Report.create({
        reporter: user._id,
        target: targetId,
        targetType,
        reason,
        description,
        status: 'Pending'
    });

    return { success: true };
}

export async function blockUser(userIdToBlock: string) {
    const session = await auth();
    if (!session?.user) throw new Error('Unauthorized');

    await dbConnect();
    // @ts-ignore
    const user = await User.findOne({ npi: session.user.npi });
    if (!user) throw new Error('User not found');

    if (!user.blockedUsers.includes(userIdToBlock)) {
        user.blockedUsers.push(userIdToBlock);
        await user.save();
    }
    
    revalidatePath('/hearth');
    return { success: true };
}

export async function hidePost(postId: string) {
    const session = await auth();
    if (!session?.user) throw new Error('Unauthorized');

    await dbConnect();
    // @ts-ignore
    const user = await User.findOne({ npi: session.user.npi });
    
    if (!user.hiddenPosts.includes(postId)) {
        user.hiddenPosts.push(postId);
        await user.save();
    }

    revalidatePath('/hearth');
    return { success: true };
}
