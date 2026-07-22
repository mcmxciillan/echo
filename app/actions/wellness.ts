'use server';

import { auth } from '@/auth';
import dbConnect from '@/lib/mongoose';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';

export async function logDailyWellness(score: number, mood: string) {
    const session = await auth();
    if (!session?.user) throw new Error('Unauthorized');

    await dbConnect();
    // @ts-ignore
    const user = await User.findOne({ npi: session.user.npi });
    if (!user) throw new Error('User not found');

    if (!user.wellnessLogs) user.wellnessLogs = [];
    
    // Check if tracked today
    const today = new Date();
    const hasTrackedToday = user.wellnessLogs.some((log: any) => 
        new Date(log.date).toDateString() === today.toDateString()
    );

    if (!hasTrackedToday) {
        user.wellnessLogs.push({
            date: today,
            score,
            mood
        });
        await user.save();
    }

    revalidatePath('/hearth');
    return { success: true };
}

export async function toggleQuietMode(enabled: boolean) {
    const session = await auth();
    if (!session?.user) throw new Error('Unauthorized');

    await dbConnect();
    // @ts-ignore
    const user = await User.findOne({ npi: session.user.npi });
    if (!user) throw new Error('User not found');

    if (!user.wellnessSettings) user.wellnessSettings = {};
    
    user.wellnessSettings.quietMode = enabled;
    user.wellnessSettings.quietModeEnd = enabled ? new Date(Date.now() + 8 * 60 * 60 * 1000) : undefined; // Auto-off in 8h

    await user.save();
    revalidatePath('/hearth');
    return { success: true, quietMode: enabled };
}

export async function getWellnessStatus() {
     const session = await auth();
    if (!session?.user) return null;

    await dbConnect();
    // @ts-ignore
    const user = await User.findOne({ npi: session.user.npi }).select('wellnessLogs wellnessSettings');
    if (!user) return null;

    const today = new Date();
    const hasTrackedToday = user.wellnessLogs?.some((log: any) => 
        new Date(log.date).toDateString() === today.toDateString()
    );

    return {
        hasTrackedToday,
        quietMode: user.wellnessSettings?.quietMode || false
    };
}
