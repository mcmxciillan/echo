'use server';

import { auth } from '@/auth';
import dbConnect from '@/lib/mongoose';
import Group from '@/models/Group';
import { revalidatePath } from 'next/cache';

export async function createGroup(name: string, description: string, isPrivate: boolean = false) {
  const session = await auth();
  if (!session?.user) {
    throw new Error('Unauthorized');
  }

  await dbConnect();
  // @ts-ignore
  const user = await User.findOne({ npi: session.user.npi });
  if (!user) throw new Error('User not found');

  try {
    const group = await Group.create({
      name,
      description,
      privacy: isPrivate ? 'Private' : 'Public',
      creator: user._id,
      members: [{
          user: user._id,
          role: 'Admin',
          joinedAt: new Date()
      }]
    });
    
    revalidatePath('/hearth');
    return { success: true, groupId: group._id.toString() };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function requestJoinGroup(groupId: string) {
    const session = await auth();
    if (!session?.user) throw new Error('Unauthorized');

    await dbConnect();
    // @ts-ignore
    const user = await User.findOne({ npi: session.user.npi });
    if (!user) throw new Error('User not found');

    const group = await Group.findById(groupId);
    if (!group) throw new Error('Group not found');

    // Check if already member
    const isMember = group.members.some((m: any) => m.user.toString() === user._id.toString());
    if (isMember) return { success: false, message: 'Already a member' };

    // Check if already requested
    if (group.joinRequests.includes(user._id)) return { success: true, message: 'Request already sent' };

    group.joinRequests.push(user._id);
    await group.save();
    return { success: true };
}

export async function approveMember(groupId: string, targetUserId: string) {
    const session = await auth();
    if (!session?.user) throw new Error('Unauthorized');

    await dbConnect();
    // @ts-ignore
    const admin = await User.findOne({ npi: session.user.npi });
    const group = await Group.findById(groupId);
    
    // Authorization: Must be Admin
    const membership = group.members.find((m: any) => m.user.toString() === admin._id.toString());
    if (!membership || membership.role !== 'Admin') {
        throw new Error('Not authorized to approve members');
    }

    // Move from requests to members
    group.joinRequests = group.joinRequests.filter((id: any) => id.toString() !== targetUserId);
    group.members.push({
        user: targetUserId,
        role: 'Member',
        joinedAt: new Date()
    });

    await group.save();
    revalidatePath(`/groups/${groupId}`);
    return { success: true };
}

export async function getGroups() {
    await dbConnect();
    const groups = await Group.find({}).sort({ createdAt: -1 }).populate('creator', 'firstName lastName');
    return JSON.parse(JSON.stringify(groups));
}
