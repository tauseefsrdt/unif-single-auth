export interface Product {
  id: number;
  image?: string;
  title?: string;
  description?: string;
  path: string;
  appUrl: string;
}

export interface Annoucement {
  titles: string; //  Don't make optional if always provided
  descriptions: string;
}
export interface ContactPerson {
  fullName: string;
  designation: string;
  contactNumber: string;
  emailId: string;
}

export interface ClientData {
  companyName: string;
  website: string;
  numberOfEmployee: number;
  address: string;
  contactNumber: string;
  officialEmailId: string;
  status: boolean;
  clientBusinessTypeId: number;
  contactPersons: ContactPerson[];
}

export interface BusinessType {
  businessTypeId: number; // ✅ renamed
  businessTypeName: string;
}

export interface Application {
  appId: number;
  appName: string;
  appDescription: string;
  appIcon: string | null;
}

export interface ClientDetail {
  companyName: string;
  website: string;
  numberOfEmployee: number;
  address: string;
  contactNumber: string;
  officialEmailId: string;
  status: boolean;
  clientBusinessTypeId: number;
  contactPersons: {
    fullName: string;
    designation: string;
    contactNumber: string;
    emailId: string;
    alternateNumber?: string | null;
  }[];
}
