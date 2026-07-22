"use client";
import dynamic from "next/dynamic";

const SupervisionTracker = dynamic(() => import("./supervision-tracker"), {
	ssr: false,
});

export default function SupervisionPage() {
	return <SupervisionTracker />;
}
