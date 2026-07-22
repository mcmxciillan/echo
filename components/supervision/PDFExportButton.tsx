"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import { Button } from "baseui/button";
import React from "react";
import { CertificatePDF } from "./CertificatePDF";

interface Props {
	logs: any[];
	user: { name?: string | null };
}

export default function PDFExportButton({ logs, user }: Props) {
	return (
		<PDFDownloadLink
			document={<CertificatePDF logs={logs} name={user.name || "Clinician"} />}
			fileName={`supervision-log-${new Date().toISOString().split("T")[0]}.pdf`}
		>
			{/* @ts-ignore */}
			{({ blob, url, loading, error }) => (
				<Button size="compact" isLoading={loading}>
					{loading ? "Generating..." : "📄 Export PDF Report"}
				</Button>
			)}
		</PDFDownloadLink>
	);
}
