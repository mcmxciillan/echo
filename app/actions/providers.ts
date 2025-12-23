'use server';

import { auth } from '@/auth';
import dbConnect from '@/lib/mongoose';
import User from '@/models/User';

export async function searchProviders(params: { taxonomy?: string; state?: string }) {
  await dbConnect();
  
  const query: any = { role: 'Provider' }; // Only list providers
  
  if (params.taxonomy) {
      query.taxonomy = { $regex: params.taxonomy, $options: 'i' };
  }
  
  if (params.state) {
      query.licenseState = { $regex: params.state, $options: 'i' };
  }

  // Limit results for performance/safety
  const providers = await User.find(query)
    .select('firstName lastName taxonomy licenseState verified')
    .limit(20)
    .lean();
    
  return JSON.parse(JSON.stringify(providers));
}
