import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongoose';
import Resource from '@/models/Resource';
import User from '@/models/User';

// Seeding Data
const INITIAL_RESOURCES = [
    {
        title: 'Burnout Assessment Scale (MBI)',
        type: 'PDF',
        url: 'https://www.mindgarden.com/documents/MBI-HSS-MP-Sample.pdf', // Example placeholder or real public link
        description: 'Standardized tool for assessing emotional exhaustion and depersonalization in clinicians.'
    },
    {
        title: 'Private Practice Audit Checklist',
        type: 'Template',
        url: 'https://www.zeynep.wiki/audit-checklist', // Placeholder
        description: 'Prepare for insurance audits with this comprehensive documentation checklist.'
    },
    {
        title: 'Suicide Risk Assessment (Columbia-Suicide Severity Rating Scale)',
        type: 'Link',
        url: 'https://cssrs.columbia.edu/',
        description: 'Evidence-based tool for assessing suicide risk in clinical practice.'
    },
    {
        title: 'HIPAA Security Rule Toolkit',
        type: 'Link',
        url: 'https://www.healthit.gov/topic/privacy-security-and-hipaa/security-risk-assessment-tool',
        description: 'Official tool from HealthIT.gov to conduct your annual security risk assessment.'
    },
    {
        title: 'Supervision Log Template',
        type: 'Spreadsheet',
        url: 'https://docs.google.com/spreadsheets/u/0/',
        description: 'Track hours for licensure including direct/indirect and group components.'
    }
];

export async function GET(request: NextRequest) {
    // Basic security: Check for a secret query param if deployed, 
    // or just restrict to localhost/admin users.
    // For MVP/Demo, we'll allow it but check if already seeded to avoid dups.

    await dbConnect();
    
    try {
        // Find a system user or admin to attribute these to
        // For now, find ANY user to be the 'contributor', or create a System user.
        // Let's assume the first user is the admin.
        const admin = await User.findOne().sort({ createdAt: 1 });
        
        if (!admin) {
            return NextResponse.json({ message: 'No users found to attribute resources to. Create a user first.' }, { status: 400 });
        }

        let addedCount = 0;
        for (const data of INITIAL_RESOURCES) {
            const exists = await Resource.findOne({ title: data.title });
            if (!exists) {
                await Resource.create({
                    ...data,
                    contributor: admin._id
                });
                addedCount++;
            }
        }

        return NextResponse.json({ success: true, message: `Seeded ${addedCount} resources.` });

    } catch (e: any) {
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
}
