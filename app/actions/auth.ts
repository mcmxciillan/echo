'use server';

import dbConnect from '@/lib/mongoose';
import User from '@/models/User';
import { lookupNPI } from '@/lib/nppes';
import bcrypt from 'bcryptjs';
import { authenticator } from 'otplib';
import qrcode from 'qrcode';
import { auth } from '@/auth'; // Adjust path if needed

/**
 * Register a new user
 */
export async function registerUser(formData: { npi: string, lastName: string, email: string, password: string }) {
  const { npi, lastName, email, password } = formData;

  if (!npi || !lastName || !email || !password) {
      return { success: false, error: 'All fields are required' };
  }

  try {
      await dbConnect();

      // 1. Check if user already exists
      const existingUser = await User.findOne({ 
          $or: [{ npi }, { email }] 
      });

      if (existingUser) {
          return { success: false, error: 'User with this NPI or Email already exists.' };
      }

      // 2. Verify against NPPES
      const nppesData = await lookupNPI(npi);
      if (!nppesData) {
          return { success: false, error: 'NPI not found in registry.' };
      }

      // Check Last Name match (case-insensitive)
      if (nppesData.basic.last_name.toLowerCase() !== lastName.toLowerCase()) {
          return { success: false, error: 'NPI does not match provided Last Name.' };
      }

      // 3. Create User
      const taxonomyDesc = nppesData.taxonomies.find((t: any) => t.primary)?.desc || "Unknown";
      const state = nppesData.addresses.find((a: any) => a.address_purpose === 'LOCATION')?.state || "Unknown";
      
      const hashedPassword = await bcrypt.hash(password, 10);

      await User.create({
          npi,
          email,
          firstName: nppesData.basic.first_name,
          lastName: nppesData.basic.last_name,
          taxonomy: taxonomyDesc,
          licenseState: state,
          verified: false,
          password: hashedPassword,
          role: 'Provider',
          mfaEnabled: false
      });

      return { success: true };

  } catch (error: any) {
      console.error('Registration Error:', error);
      return { success: false, error: error.message || 'Registration failed' };
  }
}

/**
 * Generate MFA Secret and QR Code for Setup
 */
export async function generateMFASecret() {
    const session = await auth();
    // @ts-ignore
    if (!session?.user?.npi) {
        throw new Error('Unauthorized');
    }

    const secret = authenticator.generateSecret();
    // @ts-ignore
    const otpauth = authenticator.keyuri(session.user.email || 'User', 'Echo', secret);
    const qrCode = await qrcode.toDataURL(otpauth);

    return { secret, qrCode };
}

/**
 * Verify and Enable MFA
 */
export async function verifyAndEnableMFA(token: string, secret: string) {
    const session = await auth();
    // @ts-ignore
    if (!session?.user?.npi) {
        return { success: false, error: 'Unauthorized' };
    }

    const isValid = authenticator.verify({ token, secret });

    if (!isValid) {
        return { success: false, error: 'Invalid Code' };
    }

    // Save to DB
    await dbConnect();
    // @ts-ignore
    const user = await User.findOne({ npi: session.user.npi });
    if (user) {
        user.mfaSecret = secret;
        user.mfaEnabled = true;
        await user.save();
        return { success: true };
    }

    return { success: false, error: 'User not found' };
}
