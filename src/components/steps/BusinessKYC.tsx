import React from 'react';
import { FormData, FormErrors } from '../../types/FormData';
import FileUpload from '../FileUpload';

interface BusinessKYCProps {
  formData: FormData;
  errors: FormErrors;
  onChange: (field: keyof FormData, value: any) => void;
}

const BusinessKYC: React.FC<BusinessKYCProps> = ({ formData, errors, onChange }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Business Registration & KYC</h2>
        <p className="text-gray-600">Upload your identity and business documents for verification.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FileUpload
          label="PAN Card"
          accept="image/*,.pdf"
          files={formData.panCard}
          onChange={(file) => onChange('panCard', file)}
          error={errors.panCard}
          required
          description="Upload a clear image or PDF of your PAN card"
        />

        <FileUpload
          label="Aadhaar / Passport / Voter ID"
          accept="image/*,.pdf"
          files={formData.aadhaarCard}
          onChange={(file) => onChange('aadhaarCard', file)}
          error={errors.aadhaarCard}
          required
          description="Upload any valid government ID proof"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            FSSAI License Number <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.fssaiLicense}
            onChange={(e) => onChange('fssaiLicense', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              errors.fssaiLicense ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your 14-digit FSSAI license number"
          />
          {errors.fssaiLicense && <p className="mt-1 text-sm text-red-600">{errors.fssaiLicense}</p>}
        </div>

        <FileUpload
          label="FSSAI License Certificate"
          accept="image/*,.pdf"
          files={formData.fssaiCertificate}
          onChange={(file) => onChange('fssaiCertificate', file)}
          error={errors.fssaiCertificate}
          required
          description="Upload your FSSAI license certificate"
        />
      </div>

      <FileUpload
        label="GST Registration Certificate"
        accept="image/*,.pdf"
        files={formData.gstCertificate}
        onChange={(file) => onChange('gstCertificate', file)}
        description="Optional - Upload if you have GST registration"
      />

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Bank Account Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Account Holder Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.accountHolderName}
              onChange={(e) => onChange('accountHolderName', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                errors.accountHolderName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter account holder name"
            />
            {errors.accountHolderName && <p className="mt-1 text-sm text-red-600">{errors.accountHolderName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bank Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.bankName}
              onChange={(e) => onChange('bankName', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                errors.bankName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter bank name"
            />
            {errors.bankName && <p className="mt-1 text-sm text-red-600">{errors.bankName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Account Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.accountNumber}
              onChange={(e) => onChange('accountNumber', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                errors.accountNumber ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter account number"
            />
            {errors.accountNumber && <p className="mt-1 text-sm text-red-600">{errors.accountNumber}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              IFSC Code <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.ifscCode}
              onChange={(e) => onChange('ifscCode', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                errors.ifscCode ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter IFSC code"
            />
            {errors.ifscCode && <p className="mt-1 text-sm text-red-600">{errors.ifscCode}</p>}
          </div>
        </div>
      </div>

      <FileUpload
        label="Cancelled Cheque"
        accept="image/*,.pdf"
        files={formData.cancelledCheque}
        onChange={(file) => onChange('cancelledCheque', file)}
        error={errors.cancelledCheque}
        required
        description="Upload a cancelled cheque or bank passbook first page"
      />
    </div>
  );
};

export default BusinessKYC;