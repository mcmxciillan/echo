import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { auth } from '@/auth'; // assuming next-auth
import User from '@/models/User';
import dbConnect from '@/lib/dbConnect'; // assuming

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    let stripeConnectId = user.stripeConnectId;
    if (!stripeConnectId) {
      const account = await stripe.accounts.create({ type: 'express' });
      stripeConnectId = account.id;
      user.stripeConnectId = stripeConnectId;
      await user.save();
    }

    const host = req.headers.get('host');
    const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';
    const baseUrl = `${protocol}://${host}`;

    const accountLink = await stripe.accountLinks.create({
      account: stripeConnectId,
      refresh_url: `${baseUrl}/profile`,
      return_url: `${baseUrl}/profile`,
      type: 'account_onboarding',
    });

    return NextResponse.json({ url: accountLink.url });
  } catch (error: any) {
    console.error('Error creating onboarding link', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
