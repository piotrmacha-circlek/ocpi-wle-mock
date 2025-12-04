export type OcpiVersions = {
  version: string;
  url: string;
}[]

export type OcpiModule = 'cdrs' | 'chargingprofiles' | 'commands' | 'credentials' | 'hubclientinfo' | 'locations' | 'sessions' | 'tariffs' | 'tokens';

export type OcpiEndpointRole = 'SENDER' | 'RECEIVER';

export type OcpiEndpoints = {
  version: string;
  endpoints: {
    identifier: OcpiModule;
    role: OcpiEndpointRole;
    url: string;
  }[];
}