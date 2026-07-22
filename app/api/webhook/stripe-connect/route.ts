import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import User from '@/models/User';
import Invoice from '@/models/Invoice';
import dbConnect from '@/lib/dbConnect';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get('stripe-signature') as string;

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  await dbConnect();

  try {
    if (event.type === 'account.updated') {
      const account = event.data.object as any;
      if (account.details_submitted && account.charges_enabled) {
        await User.updateOne(
          { stripeConnectId: account.id },
          { $set: { stripeConnectDetailsSubmitted: true } }
        );
      }
    } else if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any;
      const checkoutSessionId = session.id;
      const paymentIntentId = session.payment_intent as string;
      
      const invoice = await Invoice.findOne({ stripeCheckoutSessionId: checkoutSessionId });
      if (invoice) {
        invoice.status = 'paid';
        invoice.paidAt = new Date();
        invoice.stripePaymentIntentId = paymentIntentId;
        await invoice.save();
      }
    }
    return NextResponse.json({ received: true });
  } catch (error: any) {
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
