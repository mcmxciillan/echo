import dbConnect from "@/lib/mongoose";
import Invoice from "@/models/Invoice";
import User from "@/models/User";

export default async function PayInvoicePage({
	params,
	searchParams,
}: {
	params: Promise<{ invoiceId: string }>;
	searchParams: Promise<{ status?: string }>;
}) {
	await dbConnect();
	const { invoiceId } = await params;
	const { status } = await searchParams;
	const invoice = await Invoice.findById(invoiceId);
	if (!invoice) return <div>Invoice not found</div>;

	const provider = await User.findById(invoice.providerId);
	const isSuccess = status === "success";

	if (isSuccess) {
		return (
			<div className="p-8 text-center">
				<h1 className="text-2xl font-bold text-green-600">
					Payment Successful
				</h1>
				<p className="mt-4">
					Thank you for paying invoice {invoice.invoiceNumber}.
				</p>
			</div>
		);
	}

	return (
		<div className="p-8 max-w-lg mx-auto bg-white shadow-md rounded">
			<h1 className="text-2xl font-bold mb-4">
				Invoice {invoice.invoiceNumber}
			</h1>
			<div className="mb-4">
				<p>
					<strong>Provider:</strong> {provider?.firstName} {provider?.lastName}
				</p>
				<p>
					<strong>Description:</strong> {invoice.description}
				</p>
				<p>
					<strong>Amount:</strong> ${(invoice.amount / 100).toFixed(2)}
				</p>
				<p>
					<strong>Status:</strong> {invoice.status}
				</p>
			</div>

			{invoice.status !== "paid" && (
				<form method="POST" action={`/api/invoices/${invoice._id}/checkout`}>
					<button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
						Pay Invoice
					</button>
				</form>
			)}
		</div>
	);
}
