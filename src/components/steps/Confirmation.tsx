import React from 'react';
import { CheckCircle, Mail, MessageCircle, Clock, Phone } from 'lucide-react';

interface ConfirmationProps {
  formData: any;
}

const Confirmation: React.FC<ConfirmationProps> = ({ formData }) => {
  return (
    <div className="max-w-2xl mx-auto text-center space-y-8">
      <div className="space-y-4">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Registration Submitted Successfully!</h2>
        <p className="text-lg text-gray-600">
          Thank you, <span className="font-semibold text-blue-600">{formData.fullName}</span>, for registering with us.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 space-y-4">
        <h3 className="text-lg font-semibold text-blue-900">What happens next?</h3>
        <div className="space-y-3 text-left">
          <div className="flex items-start space-x-3">
            <Mail className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900">Email Confirmation</p>
              <p className="text-sm text-blue-700">You'll receive a confirmation email at {formData.email}</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <MessageCircle className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900">WhatsApp Notification</p>
              <p className="text-sm text-blue-700">Registration confirmation sent to {formData.whatsappNumber}</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900">Review Process</p>
              <p className="text-sm text-blue-700">Our team will review your application within 2-3 business days</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <Phone className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900">Follow-up Call</p>
              <p className="text-sm text-blue-700">We'll contact you for verification and next steps</p>
            </div>
          </div>
        </div>
      </div>

      {formData.scheduleInspection && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-900 mb-2">Kitchen Inspection Scheduled</h3>
          <p className="text-sm text-green-700">
            Since you opted for a kitchen inspection, our quality team will contact you within 24 hours to schedule a convenient time.
          </p>
        </div>
      )}

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Need Help?</h3>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+919876543210"
            className="inline-flex items-center justify-center px-6 py-3 border border-blue-300 text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <Phone className="w-4 h-4 mr-2" />
            Call Support
          </a>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            WhatsApp Support
          </a>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <p className="text-sm text-gray-500">
          Registration ID: <span className="font-mono text-gray-700">REG-{Date.now()}</span>
        </p>
      </div>
    </div>
  );
};

export default Confirmation;