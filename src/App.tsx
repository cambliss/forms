import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Save } from 'lucide-react';
import ProgressBar from './components/ProgressBar';
import BasicInfo from './components/steps/BasicInfo';
import BusinessKYC from './components/steps/BusinessKYC';
import QualityControl from './components/steps/QualityControl';
import MenuServices from './components/steps/MenuServices';
import LegalAgreement from './components/steps/LegalAgreement';
import Confirmation from './components/steps/Confirmation';
import { FormData, FormErrors } from './types/FormData';
import { validateStep, saveFormData, loadFormData } from './utils/formValidation';

const initialFormData: FormData = {
  // Basic Information
  fullName: '',
  vendorType: '',
  contactNumber: '',
  whatsappNumber: '',
  email: '',
  businessAddress: '',
  website: '',
  instagram: '',

  // Business Registration & KYC
  panCard: null,
  aadhaarCard: null,
  fssaiLicense: '',
  fssaiCertificate: null,
  gstCertificate: null,
  accountHolderName: '',
  bankName: '',
  accountNumber: '',
  ifscCode: '',
  cancelledCheque: null,

  // Quality Control & Food Safety
  kitchenPhotos: [],
  hygienePractices: null,
  ingredientsSourcing: '',
  teamDetails: '',

  // Menu & Services
  menuCatalog: null,
  cuisinesOffered: [],
  serviceArea: '',
  deliveryMethods: [],

  // Legal Agreement & Consent
  termsAccepted: false,
  consentVerification: false,
  scheduleInspection: false,
};

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const stepTitles = [
    'Basic Info',
    'Business KYC',
    'Quality Control',
    'Menu & Services',
    'Legal Agreement'
  ];

  useEffect(() => {
    const savedData = loadFormData();
    if (Object.keys(savedData).length > 0) {
      setFormData(prev => ({ ...prev, ...savedData }));
    }
  }, []);

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleNext = () => {
    const stepErrors = validateStep(currentStep, formData);
    
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    setErrors({});
    saveFormData(formData);

    if (currentStep < 5) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Submit form
      setIsSubmitted(true);
      // Here you would typically send the data to your backend
      console.log('Form submitted:', formData);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSaveAndContinue = () => {
    saveFormData(formData);
    alert('Your progress has been saved! You can continue later.');
  };

  const renderStep = () => {
    const commonProps = {
      formData,
      errors,
      onChange: handleInputChange
    };

    switch (currentStep) {
      case 1:
        return <BasicInfo {...commonProps} />;
      case 2:
        return <BusinessKYC {...commonProps} />;
      case 3:
        return <QualityControl {...commonProps} />;
      case 4:
        return <MenuServices {...commonProps} />;
      case 5:
        return <LegalAgreement {...commonProps} />;
      default:
        return <BasicInfo {...commonProps} />;
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Confirmation formData={formData} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ProgressBar 
        currentStep={currentStep} 
        totalSteps={5} 
        stepTitles={stepTitles} 
      />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {renderStep()}
          
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <div className="flex space-x-4">
              {currentStep > 1 && (
                <button
                  onClick={handlePrevious}
                  className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 bg-white rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </button>
              )}
              
              <button
                onClick={handleSaveAndContinue}
                className="inline-flex items-center px-6 py-3 border border-blue-300 text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <Save className="w-4 h-4 mr-2" />
                Save & Continue Later
              </button>
            </div>
            
            <button
              onClick={handleNext}
              className="inline-flex items-center px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              {currentStep === 5 ? 'Submit Registration' : 'Next Step'}
              {currentStep < 5 && <ChevronRight className="w-4 h-4 ml-2" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;