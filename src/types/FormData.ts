export interface FormData {
  // Basic Information
  fullName: string;
  vendorType: 'home-chef' | 'restaurant' | 'caterer' | 'freelancer' | '';
  contactNumber: string;
  whatsappNumber: string;
  email: string;
  businessAddress: string;
  website: string;
  instagram: string;

  // Business Registration & KYC
  panCard: File | null;
  aadhaarCard: File | null;
  fssaiLicense: string;
  fssaiCertificate: File | null;
  gstCertificate: File | null;
  accountHolderName: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  cancelledCheque: File | null;

  // Quality Control & Food Safety
  kitchenPhotos: File[];
  hygienePractices: File | null;
  ingredientsSourcing: string;
  teamDetails: string;

  // Menu & Services
  menuCatalog: File | null;
  cuisinesOffered: string[];
  serviceArea: string;
  deliveryMethods: string[];

  // Legal Agreement & Consent
  termsAccepted: boolean;
  consentVerification: boolean;
  scheduleInspection: boolean;
}

export interface FormErrors {
  [key: string]: string;
}