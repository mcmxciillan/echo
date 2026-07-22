import { redirect } from "next/navigation";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongoose";
import Invoice from "@/models/Invoice";
import User from "@/models/User";
import BillingClient from "./billing-client";

export default async function BillingPage() {
	const session = await auth();
	if (!session?.user) {
		redirect("/login");
	}

	await dbConnect();
	const user = await User.findOne({ email: session.user.email });
	if (!user) {
		redirect("/login");
	}

	const invoicesData = await Invoice.find({ providerId: user._id }).sort({
		createdAt: -1,
	});

	// Map to simple JSON objects to pass to Client Component
	const invoices = invoicesData.map((inv) => ({
		id: inv._id.toString(),
		invoiceNumber: inv.invoiceNumber,
		patientName: inv.patientName,
		patientEmail: inv.patientEmail,
		amount: inv.amount,
		description: inv.description,
		status: inv.status,
		createdAt: inv.createdAt.toISOString(),
		paidAt: inv.paidAt ? inv.paidAt.toISOString() : null,
	}));

	return (
		<BillingClient
			stripeConnectId={user.stripeConnectId || null}
			detailsSubmitted={!!user.stripeConnectDetailsSubmitted}
			initialInvoices={invoices}
		/>
	);
}
