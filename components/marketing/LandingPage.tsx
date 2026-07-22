"use client";

import { Button } from "baseui/button";
import { Heading, HeadingLevel } from "baseui/heading";
import { useRouter } from "next/navigation";
import React from "react";

export default function LandingPage() {
	const router = useRouter();

	return (
		<div
			style={{
				fontFamily: "var(--font-inter)",
				color: "#171717",
				minHeight: "100vh",
				display: "flex",
				flexDirection: "column",
			}}
		>
			{/* Navbar */}
			<nav
				style={{
					padding: "20px 40px",
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					backgroundColor: "#fff",
					borderBottom: "1px solid #eee",
				}}
			>
				<div
					style={{
						fontFamily: "var(--font-lora)",
						fontSize: "24px",
						fontWeight: "bold",
						color: "#4B2C5E",
					}}
				>
					Echo
				</div>
				<div>
					<Button
						onClick={() => router.push("/login")}
						kind="tertiary"
						style={{ marginRight: "12px" }}
					>
						Login
					</Button>
					<Button onClick={() => router.push("/register")}>Join Now</Button>
				</div>
			</nav>

			{/* Hero Section */}
			<section
				style={{
					backgroundColor: "#FBF8FD",
					padding: "80px 20px",
					textAlign: "center",
					flex: 1,
				}}
			>
				<div style={{ maxWidth: "800px", margin: "0 auto" }}>
					<HeadingLevel>
						<Heading
							style={{
								fontFamily: "var(--font-lora)",
								fontSize: "clamp(32px, 5vw, 48px)",
								color: "#4B2C5E",
								marginBottom: "24px",
							}}
						>
							The Verified Safety Net for Clinicians
						</Heading>
					</HeadingLevel>
					<p
						style={{
							fontSize: "18px",
							lineHeight: "1.6",
							color: "#555",
							marginBottom: "40px",
						}}
					>
						Practice is hard. You shouldn't do it alone. Join a secure,
						anonymous community of verified providers to prevent burnout,
						consult on cases, and manage your practice risk.
					</p>
					<div
						style={{
							display: "flex",
							gap: "16px",
							justifyContent: "center",
							flexWrap: "wrap",
						}}
					>
						<Button size="large" onClick={() => router.push("/register")}>
							Verify my NPI to Join
						</Button>
						<Button
							size="large"
							kind="secondary"
							onClick={() => (window.location.href = "#features")}
						>
							Explore Features
						</Button>
					</div>
				</div>
			</section>

			{/* Features Grid */}
			<section
				id="features"
				style={{ padding: "60px 20px", backgroundColor: "#fff" }}
			>
				<div style={{ maxWidth: "1000px", margin: "0 auto" }}>
					<div
						style={{
							display: "grid",
							gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
							gap: "32px",
						}}
					>
						{/* Feature 1: Wellness & Support */}
						<div
							style={{
								border: "1px solid #eee",
								borderRadius: "12px",
								padding: "24px",
								backgroundColor: "#FAFAFA",
							}}
						>
							<h3
								style={{
									margin: "0 0 16px 0",
									fontSize: "22px",
									fontFamily: "var(--font-lora)",
									color: "#4B2C5E",
								}}
							>
								Wellness First
							</h3>
							<ul
								style={{
									paddingLeft: "20px",
									color: "#555",
									lineHeight: "1.6",
								}}
							>
								<li>
									<strong>The Hearth:</strong> Anonymous peer support feed.
								</li>
								<li>
									<strong>Burnout Tracker:</strong> Daily pulse check & mood
									logging.
								</li>
								<li>
									<strong>Quiet Mode:</strong> Silence notifications to recover.
								</li>
							</ul>
						</div>

						{/* Feature 2: Clinical Practice */}
						<div
							style={{
								border: "1px solid #eee",
								borderRadius: "12px",
								padding: "24px",
								backgroundColor: "#FAFAFA",
							}}
						>
							<h3
								style={{
									margin: "0 0 16px 0",
									fontSize: "22px",
									fontFamily: "var(--font-lora)",
									color: "#4B2C5E",
								}}
							>
								Clinical Tools
							</h3>
							<ul
								style={{
									paddingLeft: "20px",
									color: "#555",
									lineHeight: "1.6",
								}}
							>
								<li>
									<strong>Consult Wing:</strong> Secure, PHI-safe case
									collaboration.
								</li>
								<li>
									<strong>Crisis Locator:</strong> Instant local emergency
									resources.
								</li>
								<li>
									<strong>Ethics Bot:</strong> AI guidance on clinical codes.
								</li>
							</ul>
						</div>

						{/* Feature 3: Practice Management */}
						<div
							style={{
								border: "1px solid #eee",
								borderRadius: "12px",
								padding: "24px",
								backgroundColor: "#FAFAFA",
							}}
						>
							<h3
								style={{
									margin: "0 0 16px 0",
									fontSize: "22px",
									fontFamily: "var(--font-lora)",
									color: "#4B2C5E",
								}}
							>
								Practice Operations
							</h3>
							<ul
								style={{
									paddingLeft: "20px",
									color: "#555",
									lineHeight: "1.6",
								}}
							>
								<li>
									<strong>Coverage Finder:</strong> Find coverage for leave.
								</li>
								<li>
									<strong>Supervision Tracker:</strong> Log and sign off hours.
								</li>
								<li>
									<strong>Offline Ready:</strong> Works when the internet
									doesn't.
								</li>
							</ul>
						</div>
					</div>
				</div>
			</section>

			{/* Trust & Safety Banner */}
			<section
				style={{
					padding: "60px 20px",
					backgroundColor: "#4B2C5E",
					color: "white",
					textAlign: "center",
				}}
			>
				<div style={{ maxWidth: "600px", margin: "0 auto" }}>
					<h2
						style={{
							fontFamily: "var(--font-lora)",
							fontSize: "24px",
							marginBottom: "16px",
						}}
					>
						Built on Trust
					</h2>
					<p
						style={{
							fontSize: "16px",
							opacity: 0.9,
							lineHeight: "1.6",
							marginBottom: "24px",
						}}
					>
						Every member is identity-verified via NPI. Our community guidelines
						enforce safety, and our moderation tools ensure Echo remains a
						restorative space.
					</p>
					<div
						style={{
							display: "flex",
							justifyContent: "center",
							gap: "24px",
							opacity: 0.8,
							fontSize: "14px",
						}}
					>
						<span>✓ HIPAA Compliant Architecture</span>
						<span>✓ Encrypted Messaging</span>
						<span>✓ Verified Providers Only</span>
					</div>
				</div>
			</section>

			{/* Footer */}
			<footer
				style={{
					backgroundColor: "#331B42",
					color: "white",
					padding: "40px 20px",
					textAlign: "center",
					paddingBottom: "100px",
				}}
			>
				<div
					style={{
						maxWidth: "1000px",
						margin: "0 auto",
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						gap: "12px",
					}}
				>
					<span
						style={{
							fontWeight: "bold",
							fontFamily: "var(--font-lora)",
							fontSize: "20px",
						}}
					>
						Echo
					</span>
					<span style={{ fontSize: "14px", opacity: 0.6 }}>
						© 2024 Echo Network. All rights reserved.
					</span>
				</div>
			</footer>
		</div>
	);
}
