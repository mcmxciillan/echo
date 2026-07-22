"use client";

import {
	Check,
	Copy,
	CreditCard,
	ExternalLink,
	Loader2,
	Plus,
} from "lucide-react";
import { useRouter } from "next/navigation";
import type React from "react";
import { useState } from "react";

interface InvoiceDto {
	id: string;
	invoiceNumber: string;
	patientName: string;
	patientEmail: string;
	amount: number;
	description: string;
	status: "unpaid" | "paid" | "void";
	createdAt: string;
	paidAt: string | null;
}

interface BillingClientProps {
	stripeConnectId: string | null;
	detailsSubmitted: boolean;
	initialInvoices: InvoiceDto[];
}

export default function BillingClient({
	stripeConnectId,
	detailsSubmitted,
	initialInvoices,
}: BillingClientProps) {
	const _router = useRouter();
	const [invoices, setInvoices] = useState<InvoiceDto[]>(initialInvoices);
	const [isOnboarding, setIsOnboarding] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [copiedId, setCopiedId] = useState<string | null>(null);

	// Form State
	const [patientName, setPatientName] = useState("");
	const [patientEmail, setPatientEmail] = useState("");
	const [amount, setAmount] = useState("");
	const [description, setDescription] = useState("");
	const [showForm, setShowForm] = useState(false);

	const handleOnboard = async () => {
		setIsOnboarding(true);
		try {
			const res = await fetch("/api/stripe-connect/onboard", {
				method: "POST",
			});
			const data = await res.json();
			if (data.url) {
				window.location.href = data.url;
			} else {
				alert(data.error || "Failed to start onboarding");
				setIsOnboarding(false);
			}
		} catch (err) {
			console.error(err);
			alert("Failed to connect to Stripe");
			setIsOnboarding(false);
		}
	};

	const handleCreateInvoice = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!patientName || !patientEmail || !amount || !description) return;
		setIsSubmitting(true);

		try {
			const res = await fetch("/api/invoices", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					patientName,
					patientEmail,
					amount: parseFloat(amount),
					description,
				}),
			});

			if (!res.ok) {
				const errorData = await res.json();
				throw new Error(errorData.error || "Failed to create invoice");
			}

			const newInvoice = await res.json();
			setInvoices((prev) => [
				{
					id: newInvoice._id,
					invoiceNumber: newInvoice.invoiceNumber,
					patientName: newInvoice.patientName,
					patientEmail: newInvoice.patientEmail,
					amount: newInvoice.amount,
					description: newInvoice.description,
					status: newInvoice.status,
					createdAt: newInvoice.createdAt,
					paidAt: newInvoice.paidAt || null,
				},
				...prev,
			]);

			// Reset Form
			setPatientName("");
			setPatientEmail("");
			setAmount("");
			setDescription("");
			setShowForm(false);
		} catch (err: any) {
			alert(err.message || "Failed to create invoice");
		} finally {
			setIsSubmitting(false);
		}
	};

	const copyPaymentLink = (id: string) => {
		const link = `${window.location.origin}/pay/${id}`;
		navigator.clipboard.writeText(link);
		setCopiedId(id);
		setTimeout(() => setCopiedId(null), 2000);
	};

	return (
		<div
			style={{
				padding: "40px",
				maxWidth: "1000px",
				margin: "0 auto",
				fontFamily: "sans-serif",
			}}
		>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					marginBottom: "24px",
				}}
			>
				<h1
					style={{
						fontSize: "28px",
						color: "#4B2C5E",
						margin: 0,
						fontWeight: 700,
					}}
				>
					Billing & Payouts
				</h1>
				{detailsSubmitted && (
					<button
						onClick={() => setShowForm(!showForm)}
						style={{
							display: "flex",
							alignItems: "center",
							gap: "8px",
							backgroundColor: "#4B2C5E",
							color: "#FFF",
							border: "none",
							padding: "10px 16px",
							borderRadius: "8px",
							cursor: "pointer",
							fontWeight: 600,
						}}
					>
						<Plus size={18} />
						{showForm ? "Cancel" : "Create Invoice"}
					</button>
				)}
			</div>

			{/* Stripe Connect Connection Card */}
			<div
				style={{
					border: "1px solid #E2E2E2",
					borderRadius: "12px",
					padding: "24px",
					backgroundColor: "#FFF",
					marginBottom: "24px",
					boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: "16px",
						marginBottom: "16px",
					}}
				>
					<div
						style={{
							backgroundColor: detailsSubmitted ? "#E6F4EA" : "#FCE8E6",
							padding: "12px",
							borderRadius: "50%",
						}}
					>
						<CreditCard
							size={28}
							color={detailsSubmitted ? "#137333" : "#C5221F"}
						/>
					</div>
					<div>
						<h2 style={{ fontSize: "20px", margin: 0, fontWeight: 600 }}>
							Stripe Connect
						</h2>
						<p style={{ margin: "4px 0 0 0", color: "#666", fontSize: "14px" }}>
							Receive direct payouts for patient sessions minus a 5% commission
							fee.
						</p>
					</div>
				</div>

				{!detailsSubmitted ? (
					<div>
						<p
							style={{
								color: "#D93025",
								fontSize: "14px",
								marginBottom: "16px",
								fontWeight: 500,
							}}
						>
							Action Required: Onboard your Stripe Connect account to start
							billing patients and receiving payouts.
						</p>
						<button
							onClick={handleOnboard}
							disabled={isOnboarding}
							style={{
								display: "inline-flex",
								alignItems: "center",
								gap: "8px",
								backgroundColor: "#4B2C5E",
								color: "#FFF",
								border: "none",
								padding: "12px 24px",
								borderRadius: "8px",
								cursor: "pointer",
								fontWeight: 600,
								fontSize: "15px",
							}}
						>
							{isOnboarding ? (
								<Loader2 size={18} className="animate-spin" />
							) : (
								"Connect with Stripe"
							)}
						</button>
					</div>
				) : (
					<div>
						<p
							style={{
								color: "#137333",
								fontSize: "14px",
								margin: 0,
								fontWeight: 500,
							}}
						>
							✓ Account Connected and Ready (Stripe ID: {stripeConnectId})
						</p>
					</div>
				)}
			</div>

			{/* Invoice Creation Form */}
			{showForm && (
				<form
					onSubmit={handleCreateInvoice}
					style={{
						border: "1px solid #E2E2E2",
						borderRadius: "12px",
						padding: "24px",
						backgroundColor: "#FFF",
						marginBottom: "24px",
						boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
					}}
				>
					<h3
						style={{
							fontSize: "18px",
							margin: "0 0 16px 0",
							color: "#4B2C5E",
							fontWeight: 600,
						}}
					>
						New Patient Invoice
					</h3>
					<div
						style={{
							display: "grid",
							gridTemplateColumns: "1fr 1fr",
							gap: "16px",
							marginBottom: "16px",
						}}
					>
						<div>
							<label
								style={{
									display: "block",
									fontSize: "14px",
									marginBottom: "6px",
									fontWeight: 500,
								}}
							>
								Patient Name
							</label>
							<input
								type="text"
								value={patientName}
								onChange={(e) => setPatientName(e.target.value)}
								required
								placeholder="Jane Doe"
								style={{
									width: "100%",
									padding: "10px",
									border: "1px solid #CCC",
									borderRadius: "6px",
									boxSizing: "border-box",
								}}
							/>
						</div>
						<div>
							<label
								style={{
									display: "block",
									fontSize: "14px",
									marginBottom: "6px",
									fontWeight: 500,
								}}
							>
								Patient Email
							</label>
							<input
								type="email"
								value={patientEmail}
								onChange={(e) => setPatientEmail(e.target.value)}
								required
								placeholder="jane@example.com"
								style={{
									width: "100%",
									padding: "10px",
									border: "1px solid #CCC",
									borderRadius: "6px",
									boxSizing: "border-box",
								}}
							/>
						</div>
					</div>

					<div
						style={{
							display: "grid",
							gridTemplateColumns: "1fr 2fr",
							gap: "16px",
							marginBottom: "16px",
						}}
					>
						<div>
							<label
								style={{
									display: "block",
									fontSize: "14px",
									marginBottom: "6px",
									fontWeight: 500,
								}}
							>
								Amount ($ USD)
							</label>
							<input
								type="number"
								value={amount}
								onChange={(e) => setAmount(e.target.value)}
								required
								min="1"
								step="0.01"
								placeholder="150.00"
								style={{
									width: "100%",
									padding: "10px",
									border: "1px solid #CCC",
									borderRadius: "6px",
									boxSizing: "border-box",
								}}
							/>
						</div>
						<div>
							<label
								style={{
									display: "block",
									fontSize: "14px",
									marginBottom: "6px",
									fontWeight: 500,
								}}
							>
								Session Description
							</label>
							<input
								type="text"
								value={description}
								onChange={(e) => setDescription(e.target.value)}
								required
								placeholder="50-Minute Therapy Session"
								style={{
									width: "100%",
									padding: "10px",
									border: "1px solid #CCC",
									borderRadius: "6px",
									boxSizing: "border-box",
								}}
							/>
						</div>
					</div>

					<button
						type="submit"
						disabled={isSubmitting}
						style={{
							backgroundColor: "#4B2C5E",
							color: "#FFF",
							border: "none",
							padding: "12px 24px",
							borderRadius: "8px",
							cursor: "pointer",
							fontWeight: 600,
						}}
					>
						{isSubmitting ? "Creating..." : "Send Invoice"}
					</button>
				</form>
			)}

			{/* Invoices List */}
			<div
				style={{
					border: "1px solid #E2E2E2",
					borderRadius: "12px",
					padding: "24px",
					backgroundColor: "#FFF",
					boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
				}}
			>
				<h2 style={{ fontSize: "20px", margin: "0 0 16px 0", fontWeight: 600 }}>
					Sent Invoices
				</h2>
				{invoices.length === 0 ? (
					<p style={{ color: "#666", textAlign: "center", padding: "24px 0" }}>
						No invoices created yet.
					</p>
				) : (
					<div style={{ overflowX: "auto" }}>
						<table
							style={{
								width: "100%",
								borderCollapse: "collapse",
								textAlign: "left",
							}}
						>
							<thead>
								<tr
									style={{
										borderBottom: "2px solid #E2E2E2",
										color: "#666",
										fontSize: "14px",
									}}
								>
									<th style={{ padding: "12px 8px" }}>Invoice #</th>
									<th style={{ padding: "12px 8px" }}>Patient</th>
									<th style={{ padding: "12px 8px" }}>Description</th>
									<th style={{ padding: "12px 8px" }}>Amount</th>
									<th style={{ padding: "12px 8px" }}>Status</th>
									<th style={{ padding: "12px 8px" }}>Date</th>
									<th style={{ padding: "12px 8px" }}>Actions</th>
								</tr>
							</thead>
							<tbody>
								{invoices.map((inv) => (
									<tr
										key={inv.id}
										style={{ borderBottom: "1px solid #EEE", fontSize: "14px" }}
									>
										<td style={{ padding: "12px 8px", fontWeight: 600 }}>
											{inv.invoiceNumber}
										</td>
										<td style={{ padding: "12px 8px" }}>
											<div>{inv.patientName}</div>
											<div style={{ fontSize: "12px", color: "#666" }}>
												{inv.patientEmail}
											</div>
										</td>
										<td style={{ padding: "12px 8px" }}>{inv.description}</td>
										<td style={{ padding: "12px 8px", fontWeight: 500 }}>
											${(inv.amount / 100).toFixed(2)}
										</td>
										<td style={{ padding: "12px 8px" }}>
											<span
												style={{
													display: "inline-block",
													padding: "4px 8px",
													borderRadius: "12px",
													fontSize: "12px",
													fontWeight: 600,
													backgroundColor:
														inv.status === "paid" ? "#E6F4EA" : "#FFF0E6",
													color: inv.status === "paid" ? "#137333" : "#D96B27",
												}}
											>
												{inv.status}
											</span>
										</td>
										<td style={{ padding: "12px 8px" }}>
											{new Date(inv.createdAt).toLocaleDateString()}
										</td>
										<td style={{ padding: "12px 8px" }}>
											{inv.status === "unpaid" ? (
												<div style={{ display: "flex", gap: "8px" }}>
													<button
														onClick={() => copyPaymentLink(inv.id)}
														style={{
															background: "none",
															border: "none",
															color: "#4B2C5E",
															cursor: "pointer",
															display: "inline-flex",
															alignItems: "center",
															gap: "4px",
															padding: 0,
															fontWeight: 500,
														}}
													>
														{copiedId === inv.id ? (
															<Check size={16} color="green" />
														) : (
															<Copy size={16} />
														)}
														{copiedId === inv.id ? "Copied" : "Link"}
													</button>
													<a
														href={`/pay/${inv.id}`}
														target="_blank"
														rel="noreferrer"
														style={{
															display: "inline-flex",
															alignItems: "center",
															gap: "4px",
															color: "#666",
															textDecoration: "none",
															fontWeight: 500,
														}}
													>
														<ExternalLink size={16} />
														View
													</a>
												</div>
											) : (
												<span style={{ color: "#666", fontSize: "12px" }}>
													Paid{" "}
													{inv.paidAt &&
														new Date(inv.paidAt).toLocaleDateString()}
												</span>
											)}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}
			</div>
		</div>
	);
}
