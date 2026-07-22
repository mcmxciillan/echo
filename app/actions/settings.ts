'use server';

import { auth } from '@/auth';
import dbConnect from '@/lib/mongoose';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';

export async function updateEmailSettings(settings: { replies: boolean; messages: boolean }) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');
  await dbConnect();

  // @ts-ignore
  const user = await User.findOne({ npi: session.user.npi });
  if (!user) throw new Error('User not found');

  try {
      user.emailSettings = settings;
      await user.save();
      revalidatePath('/profile');
      return { success: true };
  } catch (e: any) {
      return { success: false, error: e.message };
  }
}

export async function getEmailSettings() {
    const session = await auth();
    if (!session?.user) throw new Error('Unauthorized');
    await dbConnect();

    // @ts-ignore
    const user = await User.findOne({ npi: session.user.npi });
    if (!user) return { replies: true, messages: true }; // Default

    return {
        replies: user.emailSettings?.replies ?? true,
        messages: user.emailSettings?.messages ?? true
    };
}
