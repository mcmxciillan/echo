'use server';

import { auth } from '@/auth';
import User from '@/models/User';
import dbConnect from '@/lib/mongoose';
import { revalidatePath } from 'next/cache';

// Unauthenticated Fetcher
export async function getPublicProfile(slug: string) {
  try {
    await dbConnect();
    
    // Find user by slug and ensure public profile is enabled
    const user = await User.findOne({ slug, publicProfileEnabled: true })
      .select('firstName lastName bio specialties insuranceAccepted practiceAddress taxonomyCode licenseState')
      .lean();

    if (!user) return { success: false, message: 'Profile not found' };

    return { 
      success: true, 
      profile: {
        ...user,
        _id: user._id.toString(),
      } 
    };
  } catch (error) {
    console.error('Get Public Profile Error:', error);
    return { success: false, message: 'Internal Server Error' };
  }
}

// Authenticated Settings Update
export async function updateProfileSettings(data: {
  bio: string;
  specialties: string[];
  insuranceAccepted: string[];
  publicProfileEnabled: boolean;
  slug?: string;
}) {
  try {
    const session = await auth();
    if (!session?.user?.id) return { success: false, message: 'Unauthorized' };

    await dbConnect();

    // Validate Slug Uniqueness if changing
    if (data.slug) {
      const existingUser = await User.findOne({ slug: data.slug, _id: { $ne: session.user.id } });
      if (existingUser) {
        return { success: false, message: 'This URL handle is already taken.' };
      }
    }

    await User.findByIdAndUpdate(session.user.id, {
      bio: data.bio,
      specialties: data.specialties,
      insuranceAccepted: data.insuranceAccepted,
      publicProfileEnabled: data.publicProfileEnabled,
      slug: data.slug,
    });

    revalidatePath('/profile');
    revalidatePath(`/u/${data.slug}`);
    
    return { success: true };
  } catch (error) {
    console.error('Update Profile Settings Error:', error);
    return { success: false, message: 'Failed to update settings' };
  }
}
