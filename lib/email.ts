import { Resend } from 'resend';

// Initialize lazily or with a dummy if missing to prevent build crash
// ideally process.env.RESEND_API_KEY should be present
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendEmail({ to, subject, html }: { to: string, subject: string, html: string }) {
    if (!resend) {
        console.warn('RESEND_API_KEY is missing. Email not sent.');
        return { success: false, error: 'Missing API Key' };
    }

    try {
        const data = await resend.emails.send({
            from: 'Echo <onboarding@resend.dev>', // Default for Resend testing, in prod change to your verified domain
            to,
            subject,
            html,
        });
        return { success: true, id: data.data?.id };
    } catch (error) {
        console.error('Failed to send email:', error);
        return { success: false, error };
    }
}

export const EMAIL_TEMPLATES = {
    newReply: (authorName: string, postTitle: string, replyContent: string, link: string) => `
        <div style="font-family: sans-serif; padding: 20px; color: #333;">
            <h2>New Reply on Echo</h2>
            <p><strong>${authorName}</strong> replied to your post: <em>"${postTitle}"</em></p>
            <blockquote style="border-left: 4px solid #ddd; padding-left: 10px; color: #555;">
                ${replyContent}
            </blockquote>
            <p>
                <a href="${link}" style="background-color: #000; color: #fff; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Reply</a>
            </p>
        </div>
    `,
    newMessage: (senderName: string, messageContent: string, link: string) => `
        <div style="font-family: sans-serif; padding: 20px; color: #333;">
            <h2>New Message from ${senderName}</h2>
            <p>You have received a secure message on Echo.</p>
            <blockquote style="border-left: 4px solid #ddd; padding-left: 10px; color: #555;">
                ${messageContent}
            </blockquote>
             <p>
                <a href="${link}" style="background-color: #000; color: #fff; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Reply Now</a>
            </p>
        </div>
    `
};
