"use client";

import { Heading, HeadingLevel } from "baseui/heading";
import { Select } from "baseui/select";
import { Phone } from "lucide-react";
import React, { useState } from "react";

const RESOURCES: Record<string, any[]> = {
	CA: [
		{
			name: "California Youth Crisis Line",
			phone: "1-800-843-5200",
			desc: "24/7 Crisis line for youth/families.",
		},
		{
			name: "San Francisco Mobile Crisis",
			phone: "415-970-4000",
			desc: "Assessment and intervention team.",
		},
		{
			name: "LA County Dept of Mental Health",
			phone: "1-800-854-7771",
			desc: "24/7 Access Link.",
		},
	],
	NY: [
		{
			name: "NYC Well",
			phone: "1-888-NYC-WELL",
			desc: "Free, confidential support, crisis intervention.",
		},
		{
			name: "NYS Domestic Violence Hotline",
			phone: "1-800-942-6906",
			desc: "Emergency shelter and legal advocacy.",
		},
	],
	TX: [
		{
			name: "Texas Health & Human Services",
			phone: "211",
			desc: "Mental health and substance use resources.",
		},
		{
			name: "Harris Center Crisis Line",
			phone: "713-970-7000",
			desc: "Serving Houston/Harris County.",
		},
	],
	NATIONAL: [
		{
			name: "988 Suicide & Crisis Lifeline",
			phone: "988",
			desc: "National 24/7 support.",
		},
		{
			name: "Crisis Text Line",
			phone: "Text HOME to 741741",
			desc: "Free 24/7 text support.",
		},
	],
};

export default function CrisisPage() {
	const [state, setState] = useState<any[]>([]);

	const selectedResources =
		state.length > 0 && RESOURCES[state[0].id]
			? RESOURCES[state[0].id]
			: RESOURCES["NATIONAL"];

	return (
		<div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
			<HeadingLevel>
				<Heading>Crisis Resource Locator</Heading>
			</HeadingLevel>
			<p style={{ marginBottom: "30px", color: "#666" }}>
				Find immediate psychiatric support and crisis lines tailored to your
				client&apos;s location.
			</p>

			<div style={{ marginBottom: "40px", maxWidth: "300px" }}>
				<Select
					options={[
						{ id: "CA", label: "California" },
						{ id: "NY", label: "New York" },
						{ id: "TX", label: "Texas" },
					]}
					value={state}
					placeholder="Select Client's State"
					onChange={(params) => setState(params.value as any[])}
				/>
			</div>

			<div style={{ display: "grid", gap: "20px" }}>
				<h3 style={{ borderBottom: "1px solid #ddd", paddingBottom: "10px" }}>
					{state.length > 0
						? `Resources for ${state[0].label}`
						: "National Resources"}
				</h3>

				{selectedResources.map((r, i) => (
					<div
						key={i}
						style={{
							border: "1px solid #eee",
							borderRadius: "8px",
							overflow: "hidden",
							backgroundColor: "white",
						}}
					>
						<div
							style={{
								padding: "16px",
								borderBottom: "1px solid #eee",
								fontWeight: "bold",
							}}
						>
							{r.name}
						</div>
						<div style={{ padding: "16px" }}>
							<p>{r.desc}</p>
							<div
								style={{
									display: "flex",
									alignItems: "center",
									gap: "8px",
									marginTop: "12px",
									fontSize: "18px",
									fontWeight: "bold",
								}}
							>
								<Phone size={20} /> <a href={`tel:${r.phone}`}>{r.phone}</a>
							</div>
						</div>
					</div>
				))}

				{state.length > 0 && (
					<div style={{ marginTop: "20px" }}>
						<h4>Involuntary Hold Criteria (5150 / Baker Act)</h4>
						<div
							style={{
								border: "1px solid #eee",
								borderRadius: "8px",
								padding: "16px",
								backgroundColor: "white",
							}}
						>
							<p>
								<strong>Danger to Self:</strong> Immediate threat of suicide or
								self-harm.
							</p>
							<p>
								<strong>Danger to Others:</strong> Immediate threat to kill or
								harm another.
							</p>
							<p>
								<strong>Grave Disability:</strong> Inability to provide for
								basic needs (food, clothing, shelter) due to mental disorder.
							</p>
							<br />
							<p style={{ fontSize: "12px", color: "#666" }}>
								*Criteria varies by state. Consult local county mental health
								for authorization.
							</p>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
