"use client";

import { Button } from "baseui/button";
import { Heading, HeadingLevel } from "baseui/heading";
import { Input } from "baseui/input";
import { Table } from "baseui/table"; // Deprecated component but simple for now, or use DIVs
import React, { useEffect, useState } from "react";
import { getCEUs, logCEU } from "@/app/actions/ceus";

export default function CEUTrackerComponent() {
	const [ceus, setCeus] = useState<any[]>([]);
	const [title, setTitle] = useState("");
	const [provider, setProvider] = useState("");
	const [hours, setHours] = useState("");

	const load = async () => {
		const data = await getCEUs();
		setCeus(data);
	};

	useEffect(() => {
		load();
	}, []);

	const handleLog = async () => {
		await logCEU(title, provider, parseFloat(hours), new Date()); // Date hardcoded to now for MVP
		setTitle("");
		setProvider("");
		setHours("");
		load();
	};

	const totalHours = ceus.reduce((acc, curr) => acc + curr.hours, 0);

	return (
		<div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
			<HeadingLevel>
				<Heading>CEU Tracker</Heading>
			</HeadingLevel>

			<div style={{ display: "flex", gap: "20px", marginBottom: "40px" }}>
				<div
					style={{
						flex: 1,
						border: "1px solid #eee",
						borderRadius: "8px",
						padding: "16px",
						backgroundColor: "white",
						textAlign: "center",
					}}
				>
					<h2 style={{ fontSize: "32px", margin: 0, color: "#4B2C5E" }}>
						{totalHours}
					</h2>
					<p>Total Completed Hours</p>
				</div>

				<div
					style={{
						flex: 2,
						border: "1px solid #eee",
						borderRadius: "8px",
						padding: "16px",
						backgroundColor: "white",
					}}
				>
					<h4 style={{ margin: "0 0 12px 0" }}>Log New Credit</h4>
					<div style={{ display: "flex", gap: "8px" }}>
						<Input
							value={title}
							onChange={(e) => setTitle(e.currentTarget.value)}
							placeholder="Course Title"
						/>
						<Input
							value={provider}
							onChange={(e) => setProvider(e.currentTarget.value)}
							placeholder="Provider"
						/>
						<div style={{ width: "80px" }}>
							<Input
								value={hours}
								onChange={(e) => setHours(e.currentTarget.value)}
								type="number"
								placeholder="Hrs"
							/>
						</div>
						<Button onClick={handleLog}>Log</Button>
					</div>
				</div>
			</div>

			<div style={{ border: "1px solid #eee", borderRadius: "8px" }}>
				<div
					style={{
						display: "flex",
						padding: "12px",
						background: "#f9f9f9",
						fontWeight: "bold",
					}}
				>
					<div style={{ flex: 2 }}>Title</div>
					<div style={{ flex: 1 }}>Provider</div>
					<div style={{ flex: 1 }}>Date</div>
					<div style={{ width: "60px" }}>Hours</div>
				</div>
				{ceus.map((c) => (
					<div
						key={c._id}
						style={{
							display: "flex",
							padding: "12px",
							borderTop: "1px solid #eee",
						}}
					>
						<div style={{ flex: 2 }}>{c.title}</div>
						<div style={{ flex: 1 }}>{c.provider}</div>
						<div style={{ flex: 1 }}>
							{new Date(c.dateCompleted).toLocaleDateString()}
						</div>
						<div style={{ width: "60px" }}>{c.hours}</div>
					</div>
				))}
				{ceus.length === 0 && (
					<div style={{ padding: "20px", textAlign: "center", color: "#888" }}>
						No credits logged.
					</div>
				)}
			</div>
		</div>
	);
}
