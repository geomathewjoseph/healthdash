import React from 'react';
import PatientWelcome from './PatientWelcome';
import VitalsSummary from './VitalsSummary';
import TreatmentProgress from './TreatmentProgress';
import CurrentMedications from './CurrentMedications';
import Appointments from './Appointments';

const DashboardPage: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {/* Left Column */}
      <div className="lg:col-span-1 xl:col-span-1 space-y-8">
        <PatientWelcome />
        <VitalsSummary />
      </div>

      {/* Middle Column */}
      <div className="lg:col-span-2 xl:col-span-2 space-y-8">
        <CurrentMedications />
        <TreatmentProgress />
      </div>

      {/* Right Column */}
      <div className="lg:col-span-3 xl:col-span-1 space-y-8">
        <Appointments />
        <button
          onClick={() => alert('Navigating to Health Education resources...')}
          className="relative w-full text-left bg-brand-surface rounded-3xl shadow-sm overflow-hidden min-h-[200px] group focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
        >
          <img src="https://picsum.photos/seed/health/500/300" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="Health" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="relative z-10 text-white flex flex-col h-full justify-end p-6">
            <h3 className="text-xl font-bold">Health Education</h3>
            <p className="mt-1 text-sm">Learn more about your condition.</p>
          </div>
        </button>
      </div>
    </div>
  );
};

export default DashboardPage;