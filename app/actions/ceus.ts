'use server';

import { auth } from '@/auth';
import dbConnect from '@/lib/mongoose';
import CEU from '@/models/CEU';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';

export async function logCEU(title: string, provider: string, hours: number, dateCompleted: Date) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');
  await dbConnect();

  // @ts-ignore
  const user = await User.findOne({ npi: session.user.npi });
  if (!user) throw new Error('User not found');

  try {
    await CEU.create({
      user: user._id,
      title,
      provider,
      hours,
      dateCompleted,
    });
    revalidatePath('/ceu');
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function getCEUs() {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');
  await dbConnect();

  // @ts-ignore
  const user = await User.findOne({ npi: session.user.npi });
  if (!user) return [];

  const ceus = await CEU.find({ user: user._id })
    .sort({ dateCompleted: -1 })
    .lean();
  return JSON.parse(JSON.stringify(ceus));
}
