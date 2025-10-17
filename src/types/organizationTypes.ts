export type CreateOrgPayload = {
  name: string;
  email?: string;
  whatsAppNumber: string;
  mobileNumber?: string;
  address?: {
    country?: string;
    state?: string;
    city?: string;
    addressLine1?: string;
    addressLine2?: string;
    pincode?: string;
  } | null;
  apiKey?: string;
  clientId?: string;
};

export type CreateOrgForm = {
  clientName: string;
  clientEmail: string;
  clientWhatsAppNumber: string;
  clientMobileNumber: string;
  apiKey: string;
  country: string;
  state: string;
  city: string;
  addressLine1: string;
  addressLine2: string;
  pincode: string;
};
