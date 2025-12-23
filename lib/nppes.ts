export interface NPPESTaxonomy {
  code: string;
  desc: string;
  primary: boolean;
  state: string;
  license: string;
}

export interface NPPESAddress {
  country_code: string;
  country_name: string;
  address_purpose: string;
  address_type: string;
  address_1: string;
  city: string;
  state: string;
  postal_code: string;
  telephone_number: string;
}

export interface NPPESResult {
  number: string;
  basic: {
    first_name: string;
    last_name: string;
    credential: string;
    sole_proprietor: string;
    gender: string;
    enumeration_date: string;
    last_updated: string;
    status: string;
    name_prefix: string;
    name_suffix: string;
  };
  taxonomies: NPPESTaxonomy[];
  addresses: NPPESAddress[];
}

export interface NPPESResponse {
  result_count: number;
  results: NPPESResult[];
}

export async function lookupNPI(npi: string): Promise<NPPESResult | null> {
  if (!npi || npi.length !== 10) {
    throw new Error('Invalid NPI: Must be 10 digits');
  }

  // Use a default version (2.1) and basic search
  // NPPES API is public and does not require a key for basic usage,
  // but production apps should careful about rate limiting.
  const url = `https://npiregistry.cms.hhs.gov/api/?number=${npi}&version=2.1`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
        // Handle API errors
        console.error('NPPES API Error:', response.statusText);
        return null;
    }

    const data: NPPESResponse = await response.json();

    if (data.result_count > 0 && data.results.length > 0) {
        return data.results[0];
    }
    
    return null;
  } catch (error) {
    console.error('Failed to fetch from NPPES:', error);
    return null;
  }
}
