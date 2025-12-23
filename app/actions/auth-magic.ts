'use server';

import dbConnect from '@/lib/mongoose';
import User from '@/models/User';
import crypto from 'crypto';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendMagicLink(email: string) {
  await dbConnect();
  const user = await User.findOne({ email });
  if (!user) {
    // Security: Don't reveal if user exists
    return { success: true, message: 'If an account exists, a link has been sent.' };
  }

  // Generate Token
  const token = crypto.randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

  user.magicLinkToken = token;
  user.magicLinkExpires = expires;
  await user.save();

  const link = `${process.env.AUTH_TRUST_HOST || 'http://localhost:3000'}/login/magic?token=${token}`;

  try {
      if (!process.env.RESEND_API_KEY) {
          console.log('--- MAGIC LINK (Resend Mock) ---');
          console.log(`To: ${email}`);
          console.log(`Link: ${link}`);
          console.log('--------------------------------');
          return { success: true, message: 'Check your email (console) for the link.' };
      }

      await resend.emails.send({
        from: 'Echo <onboarding@resend.dev>', // Default Resend domain. Change for prod.
        to: email,
        subject: 'Sign in to Echo',
        html: `<p>Click here to sign in to Echo:</p><p><a href="${link}">${link}</a></p>`,
      });
      return { success: true, message: 'Check your email for the login link.' };
  } catch (error) {
      console.error('Email send error:', error);
      return { success: false, error: 'Failed to send email.' };
  }
}
