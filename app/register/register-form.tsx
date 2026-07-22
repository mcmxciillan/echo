"use client";

import { Button } from "baseui/button";
import { FormControl } from "baseui/form-control";
import { Heading, HeadingLevel } from "baseui/heading";
import { Input } from "baseui/input";
import { Notification } from "baseui/notification";
import { useRouter } from "next/navigation";
import type React from "react";
import { useState } from "react";
import { registerUser } from "@/app/actions/auth";

export default function RegisterForm() {
	const [npi, setNpi] = useState("");
	const [lastName, setLastName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const router = useRouter();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError("");

		try {
			const result = await registerUser({ npi, lastName, email, password });

			if (result.success) {
				router.push("/login?registered=true");
			} else {
				setError(result.error || "Registration failed");
			}
		} catch (err: any) {
			setError(err.message || "An unexpected error occurred");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div
			style={{
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				minHeight: "100vh",
				padding: "20px",
			}}
		>
			<div
				style={{
					width: "100%",
					maxWidth: "400px",
					backgroundColor: "white",
					borderRadius: "8px",
					boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
					padding: "32px",
				}}
			>
				<HeadingLevel>
					<Heading style={{ marginBottom: "24px", textAlign: "center" }}>
						Clinician Registration
					</Heading>
				</HeadingLevel>

				{error && (
					<div
						style={{
							marginBottom: "16px",
							color: "red",
							backgroundColor: "#fff0f0",
							padding: "8px",
							borderRadius: "4px",
						}}
					>
						{error}
					</div>
				)}

				<form onSubmit={handleSubmit}>
					<FormControl
						label="NPI Number"
						caption="We verify against the NPPES registry"
					>
						<Input
							value={npi}
							onChange={(e) => setNpi(e.currentTarget.value)}
							placeholder="10-digit NPI"
							required
						/>
					</FormControl>
					<FormControl label="Last Name" caption="Must match NPPES record">
						<Input
							value={lastName}
							onChange={(e) => setLastName(e.currentTarget.value)}
							placeholder="Doe"
							required
						/>
					</FormControl>
					<FormControl label="Email">
						<Input
							value={email}
							onChange={(e) => setEmail(e.currentTarget.value)}
							type="email"
							required
						/>
					</FormControl>
					<FormControl label="Password">
						<Input
							value={password}
							onChange={(e) => setPassword(e.currentTarget.value)}
							type="password"
							required
							placeholder="Min 8 characters"
						/>
					</FormControl>
					<Button
						isLoading={loading}
						style={{ width: "100%", marginTop: "12px" }}
					>
						Create Account
					</Button>
					<div style={{ marginTop: "16px", textAlign: "center" }}>
						<a
							href="/login"
							style={{ textDecoration: "none", color: "#0070f3" }}
						>
							Already have an account? Login
						</a>
					</div>
				</form>
			</div>
		</div>
	);
}
