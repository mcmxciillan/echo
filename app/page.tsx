import { redirect } from "next/navigation";
import { auth } from "@/auth";
import LandingPage from "@/components/marketing/LandingPage";

export default async function Home() {
	const session = await auth();

	if (session?.user) {
		redirect("/hearth");
	}

	return <LandingPage />;
}
