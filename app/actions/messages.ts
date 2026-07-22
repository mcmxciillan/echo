'use server';

import { auth } from '@/auth';
import dbConnect from '@/lib/mongoose';
import Message from '@/models/Message';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';

export async function sendMessage(recipientId: string, content: string) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');
  await dbConnect();

  // @ts-ignore
  const sender = await User.findOne({ npi: session.user.npi });
  if (!sender) throw new Error('User not found');

  try {
    await Message.create({
      sender: sender._id,
      recipient: recipientId,
      content,
    });

    // Email Notification
    const recipient = await User.findById(recipientId);
    if (recipient && recipient.emailSettings?.messages !== false && recipient.email) {
         await import('@/lib/email').then(async ({ sendEmail, EMAIL_TEMPLATES }) => {
             await sendEmail({
                 to: recipient.email,
                 subject: `New Message from ${sender.firstName}`,
                 html: EMAIL_TEMPLATES.newMessage(
                     sender.firstName,
                     content,
                     `${process.env.AUTH_TRUST_HOST}/messages`
                 )
             });
         });
    }

    // In a real app we'd revalidate specific conversation paths
    // For now we might not revalidate if just sending
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function getConversations() {
   // Fetch list of users you have chatted with
   // Complex aggregation, let's keep it simple for MVP:
   // Just Get all messages where user is sender OR recipient
   return [];
}

export async function getMessages(otherUserId: string) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');
  await dbConnect();

  // @ts-ignore
  const currentUser = await User.findOne({ npi: session.user.npi });
  if (!currentUser) return [];

  const messages = await Message.find({
    $or: [
      { sender: currentUser._id, recipient: otherUserId },
      { sender: otherUserId, recipient: currentUser._id },
    ]
  }).sort({ createdAt: 1 }).lean();

  return JSON.parse(JSON.stringify(messages));
}
