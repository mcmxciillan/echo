import { redirect } from "next/navigation";
import { auth } from "@/auth";
import ProfileView from "./profile-view";

export default async function ProfilePage() {
	const session = await auth();

	if (!session?.user) {
		redirect("/login");
	}

	// @ts-expect-error
	const { npi, taxonomy, role, verified } = session.user;

	return (
		<ProfileView
			user={{
				name: session.user.name,
				email: session.user.email,
				npi,
				taxonomy,
				role,
				verified,
				// @ts-expect-error
				mfaEnabled: session.user.mfaEnabled,
				// @ts-expect-error
				emailSettings: session.user.emailSettings || {
					replies: true,
					messages: true,
				},
			}}
		/>
	);
}
