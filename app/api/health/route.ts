import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongoose";

export async function GET() {
	try {
		await dbConnect();
		return NextResponse.json({ status: "ok", db: "connected" });
	} catch (e: any) {
		return NextResponse.json(
			{ status: "error", error: e.message },
			{ status: 500 },
		);
	}
}
