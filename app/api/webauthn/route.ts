import { NextResponse } from 'next/server';
import { generateRegistrationOptions, verifyRegistrationResponse, generateAuthenticationOptions, verifyAuthenticationResponse } from '@simplewebauthn/server';
import dbConnect from '@/lib/mongoose';
import User from '@/models/User';
import { auth } from '@/auth';

// RP (Relying Party) Config
const rpName = 'Echo - Clinician Network';
let rpID = 'localhost';
let origin = 'http://localhost:3000';

try {
    if (process.env.AUTH_TRUST_HOST) {
        const url = new URL(process.env.AUTH_TRUST_HOST);
        rpID = url.hostname;
        origin = process.env.AUTH_TRUST_HOST;
    }
} catch (e) {
    // If invalid URL (e.g. 'true'), fallback or use as is if it looks like domain (but URL constructor needs protocol)
    console.warn('Invalid AUTH_TRUST_HOST URL, using defaults');
}

export async function POST(req: Request) {
    await dbConnect();
    const { action, email, data } = await req.json();

    try {
        // --- REGISTRATION FLOW ---
        if (action === 'register-challenge') {
            const session = await auth();
            if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
            
            const user = await User.findOne({ email: session.user.email });
            
            const options = await generateRegistrationOptions({
                rpName,
                rpID,
                userID: new TextEncoder().encode(user._id.toString()),
                userName: user.email,
                attestationType: 'none',
                // Exclude existing credentials
                excludeCredentials: user.webAuthnCredentials?.map((cred: any) => ({
                    id: cred.id,
                    transports: cred.transports,
                })),
                authenticatorSelection: {
                    residentKey: 'preferred',
                    userVerification: 'preferred',
                    authenticatorAttachment: 'platform',
                },
            });

            // Save challenge
            user.currentChallenge = options.challenge;
            await user.save();

            return NextResponse.json(options);

        } else if (action === 'register-verify') {
             const session = await auth();
             if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

             const user = await User.findOne({ email: session.user.email }).select('+currentChallenge');
             
             const verification = await verifyRegistrationResponse({
                 response: data,
                 expectedChallenge: user.currentChallenge,
                 expectedOrigin: origin,
                 expectedRPID: rpID,
             });

             if (verification.verified && verification.registrationInfo) {
                 const { credential } = verification.registrationInfo;
                 
                 user.webAuthnCredentials.push({
                     id: credential.id,
                     publicKey: Buffer.from(credential.publicKey),
                     counter: credential.counter,
                     transports: credential.transports,
                 });
                 user.currentChallenge = undefined; // Clear challenge
                 await user.save();
                 
                 return NextResponse.json({ success: true });
             }
             return NextResponse.json({ error: 'Verification failed' }, { status: 400 });
        }
        
        // --- AUTHENTICATION FLOW ---
        else if (action === 'auth-challenge') {
             // For login, we might not have a session. We need the email/username.
             // Passkeys often allow "Usernameless" flow, but simpler to start with username.
             if (!email) return NextResponse.json({ error: 'Email required' }, { status: 400 });
             
             const user = await User.findOne({ email });
             if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

             const options = await generateAuthenticationOptions({
                 rpID,
                 allowCredentials: user.webAuthnCredentials?.map((cred: any) => ({
                     id: cred.id,
                     transports: cred.transports,
                 })),
                 userVerification: 'preferred',
             });

             user.currentChallenge = options.challenge;
             await user.save();
             
             return NextResponse.json(options);

        } else if (action === 'auth-verify') {
             if (!email) return NextResponse.json({ error: 'Email required' }, { status: 400 });
             const user = await User.findOne({ email }).select('+currentChallenge');

             const credential = user.webAuthnCredentials.find((cred: any) => cred.id === data.id);
             if (!credential) return NextResponse.json({ error: 'Credential not found' }, { status: 400 });

             const verification = await verifyAuthenticationResponse({
                 response: data,
                 expectedChallenge: user.currentChallenge,
                 expectedOrigin: origin,
                 expectedRPID: rpID,
                 requireUserVerification: true,
                 credential: {
                     id: credential.id,
                     publicKey: credential.publicKey,
                     counter: credential.counter,
                     transports: credential.transports,
                 },
             });

             if (verification.verified) {
                 const { authenticationInfo } = verification;
                 // Update counter
                 credential.counter = authenticationInfo.newCounter;
                 user.currentChallenge = undefined;
                 await user.save();
                 
                 return NextResponse.json({ success: true, verified: true });
             }
             return NextResponse.json({ error: 'Verification failed' }, { status: 400 });
        }

        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });

    } catch (error) {
        console.error('WebAuthn Error:', error);
        return NextResponse.json({ error: 'Internal Error' }, { status: 500 });
    }
}
