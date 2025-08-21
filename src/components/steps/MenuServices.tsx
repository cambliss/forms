import React from 'react';
import { FormData, FormErrors } from '../../types/FormData';
import FileUpload from '../FileUpload';

interface MenuServicesProps {
  formData: FormData;
  errors: FormErrors;
  onChange: (field: keyof FormData, value: any) => void;
}

const MenuServices: React.FC<MenuServicesProps> = ({ formData, errors, onChange }) => {
  const cuisineOptions = [
    'North Indian', 'South Indian', 'Chinese', 'Continental', 'Italian', 'Mexican',
    'Thai', 'Japanese', 'Mediterranean', 'Bengali', 'Gujarati', 'Punjabi',
    'Rajasthani', 'Maharashtrian', 'Street Food', 'Desserts', 'Bakery Items', 'Beverages'
  ];

  const deliveryOptions = [
    'Self Delivery', 'Partner Delivery', 'Platform Assigned', 'Pick-up Only'
  ];

  const handleCuisineChange = (cuisine: string) => {
    const currentCuisines = formData.cuisinesOffered || [];
    const updatedCuisines = currentCuisines.includes(cuisine)
      ? currentCuisines.filter(c => c !== cuisine)
      : [...currentCuisines, cuisine];
    onChange('cuisinesOffered', updatedCuisines);
  };

  const handleDeliveryChange = (method: string) => {
    const currentMethods = formData.deliveryMethods || [];
    const updatedMethods = currentMethods.includes(method)
      ? currentMethods.filter(m => m !== method)
      : [...currentMethods, method];
    onChange('deliveryMethods', updatedMethods);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Menu & Services</h2>
        <p className="text-gray-600">Tell us about your menu offerings and service capabilities.</p>
      </div>

      <FileUpload
        label="Sample Menu or Catalog"
        accept="image/*,.pdf"
        files={formData.menuCatalog}
        onChange={(file) => onChange('menuCatalog', file)}
        error={errors.menuCatalog}
        required
        description="Upload your menu card, catalog, or sample food images"
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Cuisines Offered <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {cuisineOptions.map((cuisine) => (
            <label key={cuisine} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.cuisinesOffered?.includes(cuisine) || false}
                onChange={() => handleCuisineChange(cuisine)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
              />
              <span className="text-sm text-gray-700">{cuisine}</span>
            </label>
          ))}
        </div>
        {errors.cuisinesOffered && <p className="mt-2 text-sm text-red-600">{errors.cuisinesOffered}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Service Area <span className="text-red-500">*</span>
        </label>
        <textarea
          value={formData.serviceArea}
          onChange={(e) => onChange('serviceArea', e.target.value)}
          rows={3}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
            errors.serviceArea ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="List the pin codes or areas you serve (e.g., 110001, 110002, Connaught Place, etc.)"
        />
        {errors.serviceArea && <p className="mt-1 text-sm text-red-600">{errors.serviceArea}</p>}
        <p className="mt-1 text-sm text-gray-500">Specify the areas where you can deliver your food</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Packaging & Delivery Methods <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {deliveryOptions.map((method) => (
            <label key={method} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <input
                type="checkbox"
                checked={formData.deliveryMethods?.includes(method) || false}
                onChange={() => handleDeliveryChange(method)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
              />
              <span className="text-sm text-gray-700 font-medium">{method}</span>
            </label>
          ))}
        </div>
        {errors.deliveryMethods && <p className="mt-2 text-sm text-red-600">{errors.deliveryMethods}</p>}
      </div>
    </div>
  );
};

export default MenuServices;