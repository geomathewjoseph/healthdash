import React from 'react';

interface VitalCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  onClick: () => void;
}

const VitalCard: React.FC<VitalCardProps> = ({ icon, value, label, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center text-center p-3 rounded-2xl hover:bg-gray-50 transition-colors duration-200 w-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary"
      aria-label={`View details for ${label}`}
    >
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 bg-gray-100`}>
        {icon}
      </div>
      <p className="text-2xl font-bold text-brand-text">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </button>
  );
};


const VitalsSummary: React.FC = () => {
  return (
    <div className="bg-brand-surface p-6 rounded-3xl shadow-sm">
        <h3 className="text-lg font-bold text-brand-text mb-4">Current Vitals</h3>
        <div className="grid grid-cols-3 gap-2">
             <VitalCard 
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>}
                value="72"
                label="Heart Rate"
                onClick={() => alert('Viewing heart rate history...')}
            />
            <VitalCard 
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                value="120/80"
                label="Blood Pressure"
                onClick={() => alert('Viewing blood pressure history...')}
            />
            <VitalCard 
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                value="98%"
                label="Oxygen Sat."
                onClick={() => alert('Viewing oxygen saturation history...')}
            />
        </div>
    </div>
  );
};

export default VitalsSummary;