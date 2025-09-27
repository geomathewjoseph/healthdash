import React, { useState, useEffect } from 'react';
import { CloseIcon } from '../constants';
import { generateImageSummary } from '../services/geminiService';

type MedicalRecord = {
  id: number;
  title: string;
  date: string;
  doctor: string;
  summary: string;
};

const allRecords: MedicalRecord[] = [
  { id: 1, title: 'Annual Physical Exam', date: '2023-10-15', doctor: 'Dr. Emily Carter', summary: 'Routine check-up, all vitals normal. Discussed diet and exercise.' },
  { id: 2, title: 'Cardiology Consultation', date: '2023-08-22', doctor: 'Dr. Ben Adams', summary: 'Follow-up on blood pressure. Lisinopril prescription adjusted.' },
  { id: 3, title: 'Lab Results: Blood Panel', date: '2023-10-16', doctor: 'Lab Corp', summary: 'Cholesterol levels slightly elevated. Recommended dietary changes.' },
  { id: 4, title: 'X-Ray: Right Knee', date: '2023-05-10', doctor: 'Dr. Sarah Jenkins', summary: 'No signs of fracture or significant cartilage wear. Mild arthritis noted.' },
  { id: 5, title: 'Dermatology Visit', date: '2023-09-01', doctor: 'Dr. Michael Lee', summary: 'Mole check, no suspicious lesions found. Advised on sun protection.' },
  { id: 6, title: 'Follow-up: Annual Exam', date: '2022-10-20', doctor: 'Dr. Emily Carter', summary: 'Previous year\'s annual check-up. All clear.' },
];

const RecordModal: React.FC<{ record: MedicalRecord; onClose: () => void; }> = ({ record, onClose }) => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    const handleGenerateImage = async () => {
        setIsGenerating(true);
        setError(null);
        setGeneratedImage(null);
        try {
            const imageBytes = await generateImageSummary(record.summary);
            setGeneratedImage(`data:image/png;base64,${imageBytes}`);
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <div 
                className="bg-brand-surface rounded-3xl shadow-2xl p-8 w-full max-w-2xl relative transform transition-all duration-300 ease-in-out scale-95 opacity-0 animate-fade-in-scale"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
                    aria-label="Close record details"
                >
                    <CloseIcon />
                </button>

                <h2 className="text-2xl font-bold text-brand-text">{record.title}</h2>
                <p className="text-gray-500">{record.date} - with {record.doctor}</p>
                <p className="text-gray-700 mt-4">{record.summary}</p>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="font-semibold text-brand-text mb-4">Visual Summary</h3>
                    
                    {isGenerating && (
                        <div className="flex flex-col items-center justify-center h-48 bg-gray-50 rounded-lg">
                             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-primary"></div>
                             <p className="mt-3 text-sm text-gray-500">Generating your visual summary...</p>
                        </div>
                    )}

                    {error && (
                        <div className="p-4 bg-red-50 text-red-700 rounded-lg text-center">
                            <p className="font-semibold">Generation Failed</p>
                            <p className="text-sm">{error}</p>
                             <button
                                onClick={handleGenerateImage}
                                className="mt-2 text-sm font-semibold text-red-800 hover:underline"
                            >
                                Try again
                            </button>
                        </div>
                    )}

                    {generatedImage && !isGenerating && (
                         <div className="bg-gray-50 rounded-lg overflow-hidden border">
                            <img src={generatedImage} alt="Visual summary of medical report" className="w-full h-auto object-contain" />
                        </div>
                    )}
                    
                    {!isGenerating && !generatedImage && !error && (
                        <div className="flex items-center justify-center">
                            <button
                                onClick={handleGenerateImage}
                                className="bg-brand-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-brand-accent transition-colors duration-200 flex items-center space-x-2"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                  <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"/>
                                </svg>
                                <span>Generate Visual Summary</span>
                            </button>
                        </div>
                    )}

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
    );
};


const RecordsPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [filteredRecords, setFilteredRecords] = useState<MedicalRecord[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);


  useEffect(() => {
    // Simulate API call to fetch data
    const timer = setTimeout(() => {
      setRecords(allRecords);
      setFilteredRecords(allRecords);
      setIsLoading(false);
    }, 1500); // 1.5-second delay

    // Cleanup timer on component unmount
    return () => clearTimeout(timer);
  }, []); // Empty dependency array ensures this runs only once on mount

  useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase().trim();
    if (!lowercasedQuery) {
      setFilteredRecords(records);
      return;
    }
    const results = records.filter(record =>
      record.title.toLowerCase().includes(lowercasedQuery) ||
      record.date.toLowerCase().includes(lowercasedQuery) ||
      record.doctor.toLowerCase().includes(lowercasedQuery)
    );
    setFilteredRecords(results);
  }, [searchQuery, records]);

  return (
    <>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-brand-text mb-6">Medical Records</h1>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-20" aria-label="Loading medical records">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
          </div>
        ) : (
          <>
            <div className="relative mb-8">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search records by title, date, or doctor..."
                className="w-full pl-12 pr-4 py-3 border border-gray-200 bg-brand-surface rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
              </div>
            </div>

            {filteredRecords.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRecords.map(record => (
                  <button 
                      key={record.id}
                      onClick={() => setSelectedRecord(record)}
                      className="bg-brand-surface p-6 rounded-2xl shadow-sm text-left hover:shadow-lg hover:-translate-y-1 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
                  >
                    <p className="text-sm text-gray-500">{record.date}</p>
                    <h3 className="text-lg font-bold text-brand-text mt-1">{record.title}</h3>
                    <p className="text-sm font-medium text-brand-secondary mt-1">with {record.doctor}</p>
                    <p className="text-sm text-gray-600 mt-4 line-clamp-3">{record.summary}</p>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                  <h3 className="text-xl font-semibold text-brand-text">No records found</h3>
                  <p className="text-gray-500 mt-2">Try adjusting your search query.</p>
              </div>
            )}
          </>
        )}
      </div>

      {selectedRecord && (
        <RecordModal 
            record={selectedRecord}
            onClose={() => setSelectedRecord(null)}
        />
      )}
    </>
  );
};

export default RecordsPage;