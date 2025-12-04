export type OcpiCredentialsRoleType = 'CPO' | 'EMSP' | 'HUB' | 'NAP' | 'NSP' | 'OTHER' | 'SCSP';

export type OcpiBusinessDetails = {
  name: string;
  website?: string;
  logo?: {
    url: string;
    category?: string;
    type: string;
  }
}

export type OcpiCredentialsRole = {
  role: OcpiCredentialsRoleType;
  business_details: OcpiBusinessDetails;
  party_id: string;
  country_code: string;
}

export type OcpiCredentials = {
  token: string;
  url: string;
  roles: OcpiCredentialsRole[];
}

export function ocpiCredentialsCpoRole(partyId: string, countryCode: string, name: string): OcpiCredentialsRole {
  return {
    role: 'CPO',
    business_details: {
      name
    },
    party_id: partyId,
    country_code: countryCode
  }
}