import { redirect } from "next/navigation";
import { getGroups } from "@/app/actions/groups";
import { getPosts } from "@/app/actions/posts";
import { auth } from "@/auth";
import HearthFeed from "./hearth-feed";

// Force dynamic since feed changes
export const dynamic = "force-dynamic";

export default async function HearthPage() {
	const session = await auth();
	if (!session?.user) {
		redirect("/login");
	}

	const posts = await getPosts();
	const groups = await getGroups();

	const { getWellnessStatus } = await import("@/app/actions/wellness");
	const wellnessStatus = await getWellnessStatus();

	return (
		<HearthFeed
			initialPosts={posts}
			groups={groups}
			currentUser={session.user}
			wellnessStatus={wellnessStatus}
		/>
	);
}
