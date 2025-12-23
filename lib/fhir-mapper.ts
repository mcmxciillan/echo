import { Practitioner, ClinicalImpression, Communication, Reference, Patient } from 'fhir/r4';

/**
 * FHIR Mapper Library
 * 
 * Maps application domain models to HL7 FHIR R4 Resources.
 * This ensures interoperability with external health IT systems.
 */

// --- Practitioner (User/Clinician) ---

export function mapUserToPractitioner(user: any): Practitioner {
    return {
        resourceType: 'Practitioner',
        id: user._id.toString(),
        identifier: [
            {
                use: 'official',
                system: 'http://hl7.org/fhir/sid/us-npi',
                value: user.npi
            }
        ],
        active: true,
        name: [
            {
                use: 'official',
                family: user.lastName,
                given: [user.firstName]
            }
        ],
        telecom: [
            {
                system: 'email',
                value: user.email,
                use: 'work'
            }
        ],
        qualification: [
            {
                code: {
                    text: user.taxonomy
                },
                issuer: {
                    display: user.licenseState // In real scenario, this would be a state board ref
                }
            }
        ]
    };
}

// --- ClinicalImpression (Clinical Post) ---

export function mapPostToClinicalImpression(post: any): ClinicalImpression {
    if (post.type !== 'Clinical') {
        throw new Error('Only Clinical posts can be mapped to ClinicalImpression');
    }

    const clinical = post.clinicalFields || {};

    // We represent the patient as a contained resource since we don't hold real patient records
    const containedPatient: Patient = {
        resourceType: 'Patient',
        id: 'patient-1',
        gender: mapGender(clinical.gender), 
        // We simulate age via birthDate or just note it in extension, 
        // but FHIR Patient usually wants birthDate. 
        // For anon cases, we might just skip strict Patient validation or use contained.
        extension: [
            {
                url: 'http://echo/structure-definition/age-range',
                valueString: clinical.ageRange
            }
        ]
    };

    return {
        resourceType: 'ClinicalImpression',
        id: post._id.toString(),
        status: 'completed',
        subject: {
            reference: '#patient-1',
            display: `Anonymous ${clinical.ageRange} ${clinical.gender}`
        },
        contained: [containedPatient],
        date: post.createdAt.toISOString(),
        assessor: {
            reference: `Practitioner/${post.author._id || post.author}`,
            display: 'Echo Clinician'
        },
        problem: [
            {
                display: clinical.presentingProblem
            }
        ],
        summary: post.content + '\n\nHistory: ' + (clinical.history || 'N/A'),
        note: [
            {
                text: post.content
            }
        ]
    };
}

function mapGender(gender: string): 'male' | 'female' | 'other' | 'unknown' {
    const g = gender?.toLowerCase() || '';
    if (g === 'male') return 'male';
    if (g === 'female') return 'female';
    if (g === 'non-binary' || g === 'other') return 'other';
    return 'unknown';
}

// --- Communication (Message) ---

export function mapMessageToCommunication(message: any): Communication {
    // Determine status based on read receipt
    const status = 'completed'; 

    return {
        resourceType: 'Communication',
        id: message._id.toString(),
        status: status,
        sent: message.createdAt.toISOString(),
        sender: {
            reference: `Practitioner/${message.sender}`,
        },
        recipient: [
            {
                reference: `Practitioner/${message.recipient}`
            }
        ],
        payload: [
            {
                contentString: message.content
            }
        ]
    };
}
