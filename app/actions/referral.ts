'use server';

import { auth } from '@/auth';
import Referral from '@/models/Referral';
import User from '@/models/User';
import dbConnect from '@/lib/mongoose';
import { revalidatePath } from 'next/cache';

export async function createReferral(formData: FormData) {
  try {
    const session = await auth();
    if (!session?.user?.id) return { success: false, message: 'Unauthorized' };

    await dbConnect();

    const recipientId = formData.get('recipientId') as string;
    const clientInitials = formData.get('clientInitials') as string;
    const age = parseInt(formData.get('age') as string);
    const gender = formData.get('gender') as string;
    const presentingProblem = formData.get('presentingProblem') as string;
    const insurance = formData.get('insurance') as string;

    if (!recipientId || !clientInitials || !age || !gender || !presentingProblem || !insurance) {
      return { success: false, message: 'Missing required fields' };
    }

    // Verify recipient exists
    const recipient = await User.findById(recipientId);
    if (!recipient) {
      return { success: false, message: 'Recipient not found' };
    }

    const newReferral = await Referral.create({
      referrer: session.user.id,
      recipient: recipientId,
      clientInitials,
      age,
      gender,
      presentingProblem,
      insurance,
    });

    // Real-Time Trigger
    try {
        const { pusherServer } = await import('@/lib/pusher');
        await pusherServer.trigger(`private-${recipientId}`, 'new-referral', {
            message: `New referral from Dr. ${(session.user as any).lastName || 'Unknown'}`,
            referralId: newReferral._id
        });
    } catch (error) {
        console.error('Pusher Trigger Error:', error);
        // Don't block the main action if real-time fails
    }

    revalidatePath('/referrals');
    return { success: true, referralId: newReferral._id.toString() };
  } catch (error) {
    console.error('Create Referral Error:', error);
    return { success: false, message: 'Internal Server Error' };
  }
}

export async function updateReferralStatus(referralId: string, status: 'Accepted' | 'Waitlisted' | 'Declined') {
  try {
    const session = await auth();
    if (!session?.user?.id) return { success: false, message: 'Unauthorized' };

    await dbConnect();

    const referral = await Referral.findById(referralId);
    if (!referral) return { success: false, message: 'Referral not found' };

    // Only the recipient can update the status
    if (referral.recipient.toString() !== session.user.id) {
       return { success: false, message: 'Forbidden' };
    }

    referral.status = status;
    await referral.save();

    revalidatePath('/referrals');
    return { success: true };
  } catch (error) {
    console.error('Update Referral Error:', error);
    return { success: false, message: 'Failed to update status' };
  }
}

export async function getReferrals(type: 'incoming' | 'outgoing') {
  try {
    const session = await auth();
    if (!session?.user?.id) return { success: false, referrals: [] };

    await dbConnect();

    const query = type === 'incoming' 
      ? { recipient: session.user.id } 
      : { referrer: session.user.id };

    const referrals = await Referral.find(query)
      .populate('referrer', 'firstName lastName practiceAddress')
      .populate('recipient', 'firstName lastName practiceAddress')
      .sort({ createdAt: -1 })
      .lean();

    // Serialize for Client Component
    return { 
      success: true, 
      referrals: referrals.map(r => ({
        ...r,
        _id: r._id.toString(),
        referrer: r.referrer ? { 
            _id: (r.referrer as any)._id.toString(),
            firstName: (r.referrer as any).firstName,
            lastName: (r.referrer as any).lastName,
             // @ts-ignore
            practiceAddress: (r.referrer as any).practiceAddress
        } : null,
        recipient: r.recipient ? {
            _id: (r.recipient as any)._id.toString(),
            firstName: (r.recipient as any).firstName,
            lastName: (r.recipient as any).lastName,
             // @ts-ignore
            practiceAddress: (r.recipient as any).practiceAddress
        } : null,
        createdAt: r.createdAt instanceof Date ? r.createdAt.toISOString() : r.createdAt,
        updatedAt: r.updatedAt instanceof Date ? r.updatedAt.toISOString() : r.updatedAt,
      }))
    };
  } catch (error) {
    console.error('Get Referrals Error:', error);
    return { success: false, referrals: [] };
  }
}
