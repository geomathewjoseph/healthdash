import React, { useState, useEffect } from 'react';
import { CloseIcon } from '../constants';

interface Medication {
  name: string;
  dosage: string;
  adherence: number;
  doctor: string;
  color: string;
  purpose: string;
  sideEffects: string[];
  instructions: string;
}

interface MedicationCardProps extends Omit<Medication, 'purpose' | 'sideEffects' | 'instructions'> {
  onClick: () => void;
}

interface MedicationModalProps {
    medication: Medication;
    onClose: () => void;
}

const MedicationCard: React.FC<MedicationCardProps> = ({ name, dosage, adherence, doctor, color, onClick }) => {
  return (
    <button
        onClick={onClick}
        className="bg-white p-4 rounded-2xl border w-full text-left hover:shadow-md hover:border-brand-primary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary"
        aria-label={`View details for ${name}`}
    >
      <div className="flex justify-between items-start">
        <div>
            <h4 className="font-bold text-brand-text">{name}</h4>
            <p className="text-sm text-gray-500">{dosage}</p>
        </div>
        <span className={`px-2 py-1 text-xs font-semibold text-white rounded-full`} style={{backgroundColor: color}}>Active</span>
      </div>
      <div className="mt-4">
        <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-500">Adherence</span>
            <span className="font-semibold text-brand-text">{adherence}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="h-2 rounded-full" style={{ width: `${adherence}%`, backgroundColor: color }}></div>
        </div>
      </div>
      <div className="mt-4 flex items-center space-x-2">
        <img src={`https://i.pravatar.cc/150?u=${doctor}`} alt={doctor} className="w-8 h-8 rounded-full" />
        <div>
            <p className="text-xs text-gray-400">Prescribed by</p>
            <p className="text-sm font-medium text-brand-text">{doctor}</p>
        </div>
      </div>
    </button>
  );
};

const MedicationModal: React.FC<MedicationModalProps> = ({ medication, onClose }) => {
    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => {
            window.removeEventListener('keydown', handleEsc);
        };
    }, [onClose]);

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="medication-title"
        >
            <div 
                className="bg-brand-surface rounded-3xl shadow-2xl p-8 w-full max-w-lg relative transform transition-all duration-300 ease-in-out scale-95 opacity-0 animate-fade-in-scale"
                onClick={(e) => e.stopPropagation()} // Prevents modal from closing when clicking inside
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
                    aria-label="Close medication details"
                >
                    <CloseIcon />
                </button>

                <h2 id="medication-title" className="text-2xl font-bold text-brand-text">{medication.name}</h2>
                <p className="text-gray-500">{medication.dosage}</p>
                
                <div className="mt-6 space-y-4">
                    <div>
                        <h3 className="font-semibold text-brand-text">Purpose</h3>
                        <p className="text-gray-600 mt-1">{medication.purpose}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold text-brand-text">Common Side Effects</h3>
                        <ul className="list-disc list-inside text-gray-600 mt-1">
                            {medication.sideEffects.map(effect => <li key={effect}>{effect}</li>)}
                        </ul>
                    </div>
                     <div>
                        <h3 className="font-semibold text-brand-text">Instructions</h3>
                        <p className="text-gray-600 mt-1">{medication.instructions}</p>
                    </div>
                </div>

                 <div className="mt-6 pt-4 border-t border-gray-200 flex items-center space-x-3">
                    <img src={`https://i.pravatar.cc/150?u=${medication.doctor}`} alt={medication.doctor} className="w-10 h-10 rounded-full" />
                    <div>
                        <p className="text-sm text-gray-500">Prescribed by</p>
                        <p className="text-base font-medium text-brand-text">{medication.doctor}</p>
                    </div>
                </div>
            </div>
            <style>{`
                @keyframes fade-in-scale {
                    0% { transform: scale(0.95); opacity: 0; }
                    100% { transform: scale(1); opacity: 1; }
                }
                .animate-fade-in-scale {
                    animation: fade-in-scale 0.2s ease-out forwards;
                }
            `}</style>
        </div>
    )
}


const allMedications: Medication[] = [
  { 
    name: "Lisinopril", 
    dosage: "10mg / day", 
    adherence: 92, 
    doctor: "Dr. Emily Carter", 
    color: "#374151",
    purpose: "To treat high blood pressure (hypertension) and improve survival after a heart attack.",
    sideEffects: ["Dizziness", "Headache", "Dry cough", "Fatigue"],
    instructions: "Take one tablet by mouth every morning, with or without food. Monitor your blood pressure regularly."
  },
  { 
    name: "Metformin", 
    dosage: "500mg / twice a day", 
    adherence: 78, 
    doctor: "Dr. Ben Adams", 
    color: "#374151",
    purpose: "To control high blood sugar in people with type 2 diabetes.",
    sideEffects: ["Nausea", "Diarrhea", "Upset stomach", "Metallic taste"],
    instructions: "Take one tablet with your morning and evening meals to reduce stomach upset. Do not crush or chew."
   },
  { 
    name: "Atorvastatin", 
    dosage: "20mg / day", 
    adherence: 85, 
    doctor: "Dr. Emily Carter", 
    color: "#374151",
    purpose: "To lower bad cholesterol (LDL) and fats (triglycerides) and raise good cholesterol (HDL) in the blood.",
    sideEffects: ["Joint pain", "Diarrhea", "Pain in arms or legs"],
    instructions: "Take one tablet in the evening. Avoid large amounts of grapefruit juice."
   },
  { 
    name: "Amlodipine", 
    dosage: "5mg / day", 
    adherence: 95, 
    doctor: "Dr. Ben Adams", 
    color: "#374151",
    purpose: "Used to treat high blood pressure and prevent chest pain (angina).",
    sideEffects: ["Swelling of ankles or feet", "Dizziness", "Flushing", "Headache"],
    instructions: "Take one tablet daily at the same time. May be taken with or without food."
  },
];

const CurrentMedications: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);

  const medicationsToShow = showAll ? allMedications : allMedications.slice(0, 2);

  return (
    <>
      <div className="bg-brand-surface p-6 rounded-3xl shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-brand-text">Current Medications</h3>
          <button 
              onClick={() => setShowAll(prev => !prev)} 
              className="text-sm font-medium text-brand-primary hover:underline focus:outline-none"
          >
            {showAll ? 'View less' : `View all (${allMedications.length})`}
          </button>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {medicationsToShow.map((med) => (
              <MedicationCard key={med.name} {...med} onClick={() => setSelectedMedication(med)} />
          ))}
        </div>
      </div>

      {selectedMedication && (
        <MedicationModal 
            medication={selectedMedication}
            onClose={() => setSelectedMedication(null)}
        />
      )}
    </>
  );
};

export default CurrentMedications;