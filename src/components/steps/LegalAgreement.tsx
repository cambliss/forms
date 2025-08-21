import React from 'react';
import { FormData, FormErrors } from '../../types/FormData';
import { FileText, Shield, Calendar } from 'lucide-react';

interface LegalAgreementProps {
  formData: FormData;
  errors: FormErrors;
  onChange: (field: keyof FormData, value: any) => void;
}

const LegalAgreement: React.FC<LegalAgreementProps> = ({ formData, errors, onChange }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Legal Agreement & Consent</h2>
        <p className="text-gray-600">Please review and accept our terms to complete your registration.</p>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg space-y-4">
        <div className="flex items-start space-x-3">
          <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Vendor Terms & Conditions</h3>
            <p className="text-sm text-gray-600 mb-3">
              By accepting our terms, you agree to maintain food safety standards, provide accurate information, 
              and comply with all applicable regulations. Our platform ensures fair practices and timely payments.
            </p>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="termsAccepted"
                checked={formData.termsAccepted}
                onChange={(e) => onChange('termsAccepted', e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
              />
              <label htmlFor="termsAccepted" className="text-sm text-gray-700 cursor-pointer">
                I have read and accept the <a href="#" className="text-blue-600 hover:text-blue-800 underline">Terms & Conditions</a>
                <span className="text-red-500 ml-1">*</span>
              </label>
            </div>
            {errors.termsAccepted && <p className="mt-1 text-sm text-red-600">{errors.termsAccepted}</p>}
          </div>
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-lg space-y-4">
        <div className="flex items-start space-x-3">
          <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Background Verification & Kitchen Audit</h3>
            <p className="text-sm text-gray-600 mb-3">
              To ensure food safety and quality standards, we may conduct background verification and kitchen audits. 
              This helps maintain trust and safety for all customers on our platform.
            </p>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="consentVerification"
                checked={formData.consentVerification}
                onChange={(e) => onChange('consentVerification', e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
              />
              <label htmlFor="consentVerification" className="text-sm text-gray-700 cursor-pointer">
                I consent to background verification and kitchen audit processes
                <span className="text-red-500 ml-1">*</span>
              </label>
            </div>
            {errors.consentVerification && <p className="mt-1 text-sm text-red-600">{errors.consentVerification}</p>}
          </div>
        </div>
      </div>

      <div className="bg-green-50 p-6 rounded-lg space-y-4">
        <div className="flex items-start space-x-3">
          <Calendar className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Schedule Physical Inspection</h3>
            <p className="text-sm text-gray-600 mb-3">
              Would you like to schedule a physical inspection or video audit of your kitchen? 
              This is optional but can help expedite your approval process.
            </p>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="scheduleInspection"
                checked={formData.scheduleInspection}
                onChange={(e) => onChange('scheduleInspection', e.target.checked)}
                className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
              />
              <label htmlFor="scheduleInspection" className="text-sm text-gray-700 cursor-pointer">
                Yes, I'd like to schedule a kitchen inspection/video audit
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
        <p className="text-sm text-yellow-800">
          <strong>Note:</strong> After submission, you'll receive a confirmation email and WhatsApp message. 
          Our team will review your application within 2-3 business days and contact you for next steps.
        </p>
      </div>
    </div>
  );
};

export default LegalAgreement;