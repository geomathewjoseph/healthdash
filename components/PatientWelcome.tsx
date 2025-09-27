import React from 'react';

const PatientWelcome: React.FC = () => {
  return (
    <button
      onClick={() => alert('Viewing patient profile...')}
      className="bg-brand-surface p-6 rounded-3xl shadow-sm flex flex-col items-center text-center w-full hover:shadow-lg transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
    >
      <img
        src="https://picsum.photos/id/237/200/200"
        alt="Patient"
        className="w-24 h-24 rounded-full mb-4 border-4 border-white shadow-md"
      />
      <h2 className="text-xl font-bold text-brand-text">Welcome, John Doe</h2>
      <p className="text-sm text-gray-500">Patient ID: 734-5921</p>
    </button>
  );
};

export default PatientWelcome;