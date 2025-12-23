import { createUploadthing, type FileRouter } from "uploadthing/next";
import { auth } from "@/auth";

const f = createUploadthing();

// FileRouter for your app, can contain multiple FileRoutes
export const ourFileRouter = {
  // Define as many FileRoutes as you like, each with a unique routeSlug
  resourceUploader: f({ pdf: { maxFileSize: "4MB" }, text: { maxFileSize: "1MB" } })
    // Set permissions and file types for this FileRoute
    .middleware(async ({ req }) => {
      // This code runs on your server before upload
      const session = await auth();

      // If you throw, the user will not be able to upload
      if (!session?.user) throw new Error("Unauthorized");

      // Whatever is returned here is accessible in onUploadComplete as `metadata`
      return { userId: session.user.id };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // This code RUNS ON YOUR SERVER after upload
      console.log("Upload complete for userId:", metadata.userId);
      console.log("file url", file.url);
      
      // We could save this to the User or Resource model here
      return { uploadedBy: metadata.userId };
    }),

  pfpUploader: f({ image: { maxFileSize: "2MB" } })
    .middleware(async ({ req }) => {
        const session = await auth();
        if (!session?.user) throw new Error("Unauthorized");
        return { userId: session.user.id };
    })
    .onUploadComplete(async ({ metadata, file }) => {
        console.log("Profile Pic Uploaded:", file.url);
        return { uploadedBy: metadata.userId };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
