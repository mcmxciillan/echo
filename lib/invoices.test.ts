import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';

// 1. MOCKS BEFORE IMPORTS (directly defined return values to prevent hoisting issues)
vi.mock('@/lib/mongoose', () => ({
  default: vi.fn().mockResolvedValue(true),
}));

vi.mock('@/models/User', () => ({
  default: {
    findOne: vi.fn(),
    findById: vi.fn(),
    updateOne: vi.fn(),
  },
}));

vi.mock('@/models/Invoice', () => ({
  default: {
    create: vi.fn(),
    find: vi.fn(),
    findById: vi.fn(),
    findOne: vi.fn(),
    countDocuments: vi.fn().mockResolvedValue(0),
  },
}));

vi.mock('@/auth', () => ({
  auth: vi.fn().mockResolvedValue({
    user: {
      email: 'clinician@example.com',
      role: 'Provider',
    },
  }),
}));

vi.mock('@/lib/stripe', () => ({
  stripe: {
    accounts: {
      create: vi.fn().mockResolvedValue({ id: 'acct_123' }),
    },
    accountLinks: {
      create: vi.fn().mockResolvedValue({ url: 'https://connect.stripe.com/setup/123' }),
    },
    checkout: {
      sessions: {
        create: vi.fn().mockResolvedValue({ id: 'cs_123', url: 'https://checkout.stripe.com/pay/123' }),
      },
    },
    webhooks: {
      constructEvent: vi.fn(),
    },
  },
}));

// Import models to use mocked implementations
import User from '@/models/User';
import Invoice from '@/models/Invoice';
import { stripe } from '@/lib/stripe';

// Import Route Handlers
import { POST as onboardPost } from '@/app/api/stripe-connect/onboard/route';
import { POST as invoicePost, GET as invoiceGet } from '@/app/api/invoices/route';
import { POST as checkoutPost } from '@/app/api/invoices/[id]/checkout/route';
import { POST as webhookPost } from '@/app/api/webhook/stripe-connect/route';

const mockUser = {
  _id: 'provider_123',
  email: 'clinician@example.com',
  stripeConnectId: 'acct_123',
  stripeConnectDetailsSubmitted: false,
  save: vi.fn().mockResolvedValue(true),
};

const mockInvoice = {
  _id: 'invoice_123',
  invoiceNumber: 'INV-2026-0001',
  providerId: 'provider_123',
  patientName: 'Jane Doe',
  patientEmail: 'jane@example.com',
  amount: 15000,
  description: 'Therapy session',
  status: 'unpaid',
  stripeCheckoutSessionId: '',
  stripePaymentIntentId: '',
  createdAt: new Date(),
  save: vi.fn().mockResolvedValue(true),
};

describe('Stripe Connect & Invoicing MVP Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Stripe Connect Onboarding', () => {
    it('creates stripe connect account and returns onboarding url', async () => {
      vi.mocked(User.findOne).mockResolvedValue({
        ...mockUser,
        stripeConnectId: undefined, // test creation
        save: vi.fn().mockResolvedValue(true),
      } as any);

      const request = new NextRequest('http://localhost/api/stripe-connect/onboard', {
        method: 'POST',
      });

      const response = await onboardPost(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.url).toBe('https://connect.stripe.com/setup/123');
      expect(stripe.accounts.create).toHaveBeenCalledWith({ type: 'express' });
    });
  });

  describe('Invoice Management', () => {
    it('creates an invoice successfully', async () => {
      vi.mocked(User.findOne).mockResolvedValue(mockUser as any);
      vi.mocked(Invoice.create).mockImplementation(async (body: any) => ({
        ...body,
        _id: 'invoice_123',
      }));

      const request = new NextRequest('http://localhost/api/invoices', {
        method: 'POST',
        body: JSON.stringify({
          patientName: 'Jane Doe',
          patientEmail: 'jane@example.com',
          amount: 150,
          description: 'Session',
        }),
      });

      const response = await invoicePost(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.invoiceNumber).toBe('INV-2026-0001');
      expect(data.amount).toBe(15000); // 150 * 100
      expect(data.patientName).toBe('Jane Doe');
    });

    it('lists clinician invoices', async () => {
      vi.mocked(User.findOne).mockResolvedValue(mockUser as any);
      vi.mocked(Invoice.find).mockReturnValue({
        sort: vi.fn().mockResolvedValue([mockInvoice]),
      } as any);

      const request = new NextRequest('http://localhost/api/invoices', {
        method: 'GET',
      });

      const response = await invoiceGet(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data).toHaveLength(1);
      expect(data[0].invoiceNumber).toBe('INV-2026-0001');
    });
  });

  describe('Invoice Checkout', () => {
    it('creates checkout session for unpaid invoice', async () => {
      vi.mocked(Invoice.findById).mockResolvedValue({
        ...mockInvoice,
        save: vi.fn().mockResolvedValue(true),
      } as any);
      vi.mocked(User.findById).mockResolvedValue(mockUser as any);

      const request = new NextRequest('http://localhost/api/invoices/invoice_123/checkout', {
        method: 'POST',
      });

      const response = await checkoutPost(request, { params: { id: 'invoice_123' } });
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.url).toBe('https://checkout.stripe.com/pay/123');
      expect(stripe.checkout.sessions.create).toHaveBeenCalled();
    });
  });

  describe('Stripe Webhook Handlers', () => {
    it('handles account.updated event', async () => {
      const mockEvent = {
        type: 'account.updated',
        data: {
          object: {
            id: 'acct_123',
            details_submitted: true,
            charges_enabled: true,
          },
        },
      };

      vi.mocked(stripe.webhooks.constructEvent).mockReturnValue(mockEvent as any);

      const request = new NextRequest('http://localhost/api/webhook/stripe-connect', {
        method: 'POST',
        headers: {
          'stripe-signature': 'sig_123',
        },
      });

      const response = await webhookPost(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.received).toBe(true);
      expect(User.updateOne).toHaveBeenCalledWith(
        { stripeConnectId: 'acct_123' },
        { $set: { stripeConnectDetailsSubmitted: true } }
      );
    });

    it('handles checkout.session.completed event', async () => {
      const mockEvent = {
        type: 'checkout.session.completed',
        data: {
          object: {
            id: 'cs_123',
            payment_intent: 'pi_123',
          },
        },
      };

      vi.mocked(stripe.webhooks.constructEvent).mockReturnValue(mockEvent as any);
      const mockSave = vi.fn().mockResolvedValue(true);
      vi.mocked(Invoice.findOne).mockResolvedValue({
        ...mockInvoice,
        save: mockSave,
      } as any);

      const request = new NextRequest('http://localhost/api/webhook/stripe-connect', {
        method: 'POST',
        headers: {
          'stripe-signature': 'sig_123',
        },
      });

      const response = await webhookPost(request);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.received).toBe(true);
      expect(Invoice.findOne).toHaveBeenCalledWith({ stripeCheckoutSessionId: 'cs_123' });
      expect(mockSave).toHaveBeenCalled();
    });
  });
});
