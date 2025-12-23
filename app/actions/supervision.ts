'use server';

import { auth } from '@/auth';
import dbConnect from '@/lib/mongoose';
import SupervisionLog from '@/models/SupervisionLog';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';

export async function logHours(date: Date, hours: number, type: string, notes: string) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');
  await dbConnect();

  // @ts-ignore
  const user = await User.findOne({ npi: session.user.npi });
  if (!user) throw new Error('User not found');

  try {
    await SupervisionLog.create({
      supervisee: user._id,
      date,
      hours,
      type,
      notes,
    });
    revalidatePath('/supervision');
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function getLogs() {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');
  await dbConnect();

  // @ts-ignore
  const user = await User.findOne({ npi: session.user.npi });
  if (!user) return [];

  const logs = await SupervisionLog.find({ supervisee: user._id })
    .sort({ date: -1 })
    .lean();
    
  return JSON.parse(JSON.stringify(logs));
}

export async function getSuperviseeLogs(email: string) {
    const session = await auth();
    if (!session?.user) throw new Error('Unauthorized');
    await dbConnect();

    const supervisee = await User.findOne({ email });
    if (!supervisee) return { error: 'Supervisee not found' };

    const logs = await SupervisionLog.find({ supervisee: supervisee._id })
        .sort({ date: -1 })
        .lean();

    return { 
        success: true, 
        logs: JSON.parse(JSON.stringify(logs)), 
        superviseeName: `${supervisee.firstName} ${supervisee.lastName}` 
    };
}

export async function signLog(logId: string) {
    const session = await auth();
    if (!session?.user) throw new Error('Unauthorized');
    await dbConnect();

    // @ts-ignore
    const supervisor = await User.findOne({ npi: session.user.npi });

    await SupervisionLog.findByIdAndUpdate(logId, {
        status: 'Signed',
        supervisor: supervisor._id
    });

    // Revalidate paths - difficult to revalidate dynamic client fetched data without a key
    // Client will reload
    return { success: true };
}
