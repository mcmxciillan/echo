'use server';

import { auth } from '@/auth';
import dbConnect from '@/lib/mongoose';
import Post from '@/models/Post';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';

interface CreatePostData {
  content: string;
  groupId?: string;
  isAnonymous?: boolean;
  type?: 'Social' | 'Clinical';
  clinicalFields?: {
    ageRange: string;
    gender: string;
    presentingProblem: string;
    history: string;
  };
  tags?: string[];
}

export async function createPost({ content, groupId, isAnonymous = false, type = 'Social', clinicalFields, tags = [] }: CreatePostData) {
  const session = await auth();
  if (!session?.user) {
    throw new Error('Unauthorized');
  }

  await dbConnect();
  
  // Resolve User ID from NPI (since session has NPI)
  // @ts-ignore
  const user = await User.findOne({ npi: session.user.npi });
  if (!user) throw new Error('User not found');

  // Validation for Clinical Posts
  if (type === 'Clinical') {
      if (!clinicalFields || !clinicalFields.ageRange || !clinicalFields.presentingProblem) {
          throw new Error('Clinical posts require age range and presenting problem.');
      }
      // Production Rule: Only Verified users can post Clinical cases
      if (!user.verified) {
         return { success: false, message: 'You must be a verified provider to access the Consult Wing.' };
      }
  }

  // Privacy Check for Groups
  if (groupId) {
      const { default: Group } = await import('@/models/Group'); // Dynamic import to avoid cycles if any
      const group = await Group.findById(groupId);
      if (group && group.privacy === 'Private') {
          const isMember = group.members.some((m: any) => m.user.toString() === user._id.toString());
          if (!isMember) {
              return { success: false, message: 'You must be a member to post in this private group.' };
          }
      }
  }

  try {
    const post = await Post.create({
      content,
      author: user._id,
      group: groupId || null,
      isAnonymous,
      type,
      clinicalFields,
      tags,
      vibes: {},
    });

    revalidatePath('/hearth');
    revalidatePath('/consult'); // Revalidate consult wing too
    return { success: true, postId: post._id.toString() };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function toggleVibe(postId: string, vibe: string) {
    const session = await auth();
    if (!session?.user) {
        throw new Error('Unauthorized');
    }

    await dbConnect();
    // @ts-ignore
    const user = await User.findOne({ npi: session.user.npi });
    if (!user) throw new Error('User not found');
    const userId = user._id;

    const post = await Post.findById(postId);
    if (!post) throw new Error('Post not found');

    // Initialize map if undefined (Mongoose might need direct access)
    // We use Mongoose Map logic
    const currentVibes = post.vibes.get(vibe) || [];
    const userIdStr = userId.toString();
    
    // Check if user already vibed
    const hasVibed = currentVibes.some((id: any) => id.toString() === userIdStr);

    if (hasVibed) {
        // Remove
        const newVibes = currentVibes.filter((id: any) => id.toString() !== userIdStr);
        post.vibes.set(vibe, newVibes);
    } else {
        // Add
        currentVibes.push(userId);
        post.vibes.set(vibe, currentVibes);
    }

    await post.save();
    revalidatePath('/hearth');
    return { success: true };
}

export async function getPosts(groupId?: string, search?: string) {
    await dbConnect();
    let query: any = groupId ? { group: groupId } : {};

    if (search) {
        // Simple regex search for MVP
        // In production, use MongoDB Text Search or Atlas Search
        query.content = { $regex: search, $options: 'i' };
    }

    // Safety Filtering
    const session = await auth();
    let safetyQuery = {};
    if (session?.user) {
        // @ts-ignore
        const user = await User.findOne({ npi: session.user.npi });
        if (user) {
             const blockedUsers = user.blockedUsers || [];
             const hiddenPosts = user.hiddenPosts || [];
             
             safetyQuery = {
                 author: { $nin: blockedUsers },
                 _id: { $nin: hiddenPosts }
             };
        }
    }

    const finalQuery = { ...query, ...safetyQuery };
    
    const posts = await Post.find(finalQuery)
        .sort({ createdAt: -1 })
        .populate('author', 'firstName lastName taxonomy verified') // Populate author details
        .lean(); // Faster read

    // Process for Anonymity
    // We must NOT leak author name if isAnonymous is true.
    const cleanPosts = posts.map((post: any) => {
        if (post.isAnonymous) {
             // Redact author info, keep taxonomy for context
             post.author = {
                 _id: post.author._id, // Keep ID for blocking/moderation (maybe hash it for frontend?)
                 firstName: 'Anonymous',
                 lastName: '',
                 taxonomy: post.author.taxonomy,
                 verified: post.author.verified // Show they are verified
             };
        }
        return post;
    });

    return JSON.parse(JSON.stringify(cleanPosts));
}
