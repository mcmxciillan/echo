import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import Invoice from '@/models/Invoice';
import User from '@/models/User';
import dbConnect from '@/lib/dbConnect';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await dbConnect();
    const invoiceId = params.id;
    const invoice = await Invoice.findById(invoiceId);

    if (!invoice) return NextResponse.json({ error: 'Invoice not found' }, { status: 404 });
    if (invoice.status === 'paid') return NextResponse.json({ error: 'Invoice already paid' }, { status: 400 });

    const provider = await User.findById(invoice.providerId);
    if (!provider || !provider.stripeConnectId) {
      return NextResponse.json({ error: 'Provider not connected to Stripe' }, { status: 400 });
    }

    const host = req.headers.get('host');
    const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';
    const baseUrl = `${protocol}://${host}`;

    const fee = Math.round(invoice.amount * 0.05);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Invoice ${invoice.invoiceNumber}`,
              description: invoice.description,
            },
            unit_amount: invoice.amount,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      payment_intent_data: {
        application_fee_amount: fee,
        transfer_data: {
          destination: provider.stripeConnectId,
        },
      },
      success_url: `${baseUrl}/pay/${invoiceId}?status=success`,
      cancel_url: `${baseUrl}/pay/${invoiceId}?status=cancel`,
    });

    invoice.stripeCheckoutSessionId = session.id;
    await invoice.save();

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
