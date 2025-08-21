import React from 'react';
import { FormData, FormErrors } from '../../types/FormData';
import FileUpload from '../FileUpload';

interface QualityControlProps {
  formData: FormData;
  errors: FormErrors;
  onChange: (field: keyof FormData, value: any) => void;
}

const QualityControl: React.FC<QualityControlProps> = ({ formData, errors, onChange }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Quality Control & Food Safety</h2>
        <p className="text-gray-600">Help us understand your kitchen setup and food safety practices.</p>
      </div>

      <FileUpload
        label="Kitchen Photos"
        accept="image/*"
        multiple
        files={formData.kitchenPhotos}
        onChange={(files) => onChange('kitchenPhotos', files)}
        error={errors.kitchenPhotos}
        required
        description="Upload clear photos of your cooking area, storage, and hygiene stations (minimum 3 photos)"
      />

      <FileUpload
        label="Hygiene Practices Document"
        accept=".pdf,.doc,.docx"
        files={formData.hygienePractices}
        onChange={(file) => onChange('hygienePractices', file)}
        error={errors.hygienePractices}
        required
        description="Upload your hygiene checklist, SOP document, or food safety practices (PDF format preferred)"
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Ingredients Sourcing Details
        </label>
        <textarea
          value={formData.ingredientsSourcing}
          onChange={(e) => onChange('ingredientsSourcing', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          placeholder="Describe where you source your ingredients from (local markets, organic suppliers, etc.)"
        />
        <p className="mt-1 text-sm text-gray-500">Optional - Tell us about your ingredient sourcing practices</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Team Details
        </label>
        <textarea
          value={formData.teamDetails}
          onChange={(e) => onChange('teamDetails', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          placeholder="List your team members, their experience, and any certifications (if applicable)"
        />
        <p className="mt-1 text-sm text-gray-500">Optional - Provide details about your team members and their experience</p>
      </div>
    </div>
  );
};

export default QualityControl;