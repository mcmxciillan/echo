'use server';

import { auth } from '@/auth';
import dbConnect from '@/lib/mongoose';
import Resource from '@/models/Resource';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';

export async function addResource(title: string, type: string, url: string, description: string) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');
  await dbConnect();

  // @ts-ignore
  const user = await User.findOne({ npi: session.user.npi });
  if (!user) throw new Error('User not found');

  try {
    const resource = await Resource.create({
      title,
      type,
      url,
      description,
      contributor: user._id,
    });
    revalidatePath('/resources');
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function getResources() {
  await dbConnect();
  const resources = await Resource.find({})
    .populate('contributor', 'firstName lastName taxonomy verified')
    .sort({ createdAt: -1 })
    .lean();
  return JSON.parse(JSON.stringify(resources));
}
