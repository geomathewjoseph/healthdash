import React from 'react';

const SupportPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-brand-text mb-8">Support & FAQ</h1>
      
      <div className="space-y-8">
        <div className="bg-brand-surface p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-semibold text-brand-text mb-4">Contact Information</h2>
          <p className="text-gray-600"><strong>Hospital Main Line:</strong> (555) 123-4567</p>
          <p className="text-gray-600"><strong>Billing Department:</strong> (555) 123-4568</p>
          <p className="text-gray-600"><strong>Patient Support Email:</strong> support@stjuniper.com</p>
        </div>

        <div className="bg-brand-surface p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-semibold text-brand-text mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-brand-text">How do I access the patient portal?</h3>
              <p className="text-gray-600 mt-1">You can access the patient portal through our main hospital website. You should have received an invitation via email to set up your account.</p>
            </div>
            <div>
              <h3 className="font-semibold text-brand-text">How can I reschedule my appointment?</h3>
              <p className="text-gray-600 mt-1">To reschedule, please call the department directly or use the appointment management feature in the patient portal.</p>
            </div>
             <div>
              <h3 className="font-semibold text-brand-text">Where can I find my lab results?</h3>
              <p className="text-gray-600 mt-1">Lab results are typically posted to your patient portal within 3-5 business days. You can also view them here in the "Records" section.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;