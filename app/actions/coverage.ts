'use server';

import { auth } from '@/auth';
import dbConnect from '@/lib/mongoose';
import CoverageRequest from '@/models/CoverageRequest';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';

export async function createCoverageRequest(data: any) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await dbConnect();
  // @ts-ignore
  const user = await User.findOne({ npi: session.user.npi });
  
  await CoverageRequest.create({
    ...data,
    requester: user._id,
  });

  revalidatePath('/coverage');
  return { success: true };
}

export async function getCoverageRequests(state?: string) {
  await dbConnect();
  const query = state ? { state, status: 'Open' } : { status: 'Open' };
  
  const requests = await CoverageRequest.find(query)
    .populate('requester', 'firstName lastName licenseState verified')
    .sort({ createdAt: -1 })
    .lean();

  return JSON.parse(JSON.stringify(requests));
}
