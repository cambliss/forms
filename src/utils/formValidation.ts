import { FormData, FormErrors } from '../types/FormData';

export const validateStep = (step: number, formData: FormData): FormErrors => {
  const errors: FormErrors = {};

  switch (step) {
    case 1: // Basic Information
      if (!formData.fullName.trim()) {
        errors.fullName = 'Full name is required';
      }
      if (!formData.vendorType) {
        errors.vendorType = 'Please select a vendor type';
      }
      if (!formData.contactNumber.trim()) {
        errors.contactNumber = 'Contact number is required';
      } else if (!/^\+?[\d\s-]{10,15}$/.test(formData.contactNumber)) {
        errors.contactNumber = 'Please enter a valid contact number';
      }
      if (!formData.whatsappNumber.trim()) {
        errors.whatsappNumber = 'WhatsApp number is required';
      } else if (!/^\+?[\d\s-]{10,15}$/.test(formData.whatsappNumber)) {
        errors.whatsappNumber = 'Please enter a valid WhatsApp number';
      }
      if (!formData.email.trim()) {
        errors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = 'Please enter a valid email address';
      }
      if (!formData.businessAddress.trim()) {
        errors.businessAddress = 'Business address is required';
      }
      break;

    case 2: // Business Registration & KYC
      if (!formData.panCard) {
        errors.panCard = 'PAN card is required';
      }
      if (!formData.aadhaarCard) {
        errors.aadhaarCard = 'Identity proof is required';
      }
      if (!formData.fssaiLicense.trim()) {
        errors.fssaiLicense = 'FSSAI license number is required';
      } else if (!/^\d{14}$/.test(formData.fssaiLicense)) {
        errors.fssaiLicense = 'FSSAI license must be 14 digits';
      }
      if (!formData.fssaiCertificate) {
        errors.fssaiCertificate = 'FSSAI certificate is required';
      }
      if (!formData.accountHolderName.trim()) {
        errors.accountHolderName = 'Account holder name is required';
      }
      if (!formData.bankName.trim()) {
        errors.bankName = 'Bank name is required';
      }
      if (!formData.accountNumber.trim()) {
        errors.accountNumber = 'Account number is required';
      }
      if (!formData.ifscCode.trim()) {
        errors.ifscCode = 'IFSC code is required';
      } else if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(formData.ifscCode)) {
        errors.ifscCode = 'Please enter a valid IFSC code';
      }
      if (!formData.cancelledCheque) {
        errors.cancelledCheque = 'Cancelled cheque is required';
      }
      break;

    case 3: // Quality Control & Food Safety
      if (!formData.kitchenPhotos || formData.kitchenPhotos.length < 3) {
        errors.kitchenPhotos = 'Please upload at least 3 kitchen photos';
      }
      if (!formData.hygienePractices) {
        errors.hygienePractices = 'Hygiene practices document is required';
      }
      break;

    case 4: // Menu & Services
      if (!formData.menuCatalog) {
        errors.menuCatalog = 'Menu catalog is required';
      }
      if (!formData.cuisinesOffered || formData.cuisinesOffered.length === 0) {
        errors.cuisinesOffered = 'Please select at least one cuisine';
      }
      if (!formData.serviceArea.trim()) {
        errors.serviceArea = 'Service area is required';
      }
      if (!formData.deliveryMethods || formData.deliveryMethods.length === 0) {
        errors.deliveryMethods = 'Please select at least one delivery method';
      }
      break;

    case 5: // Legal Agreement & Consent
      if (!formData.termsAccepted) {
        errors.termsAccepted = 'You must accept the terms and conditions';
      }
      if (!formData.consentVerification) {
        errors.consentVerification = 'Consent for verification is required';
      }
      break;
  }

  return errors;
};

export const saveFormData = (formData: FormData) => {
  localStorage.setItem('vendorRegistrationData', JSON.stringify(formData));
};

export const loadFormData = (): Partial<FormData> => {
  const saved = localStorage.getItem('vendorRegistrationData');
  return saved ? JSON.parse(saved) : {};
};

export const clearFormData = () => {
  localStorage.removeItem('vendorRegistrationData');
};