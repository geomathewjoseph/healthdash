import React, { useState, useEffect } from 'react';

interface ProgressBarProps {
  label: string;
  percentage: number;
  color: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ label, percentage, color }) => {
  return (
    <div className="flex flex-col items-center w-full">
      <div className="h-40 w-16 bg-gray-100 rounded-lg flex flex-col-reverse relative">
        <div
          className="rounded-lg transition-all duration-500"
          style={{ height: `${percentage}%`, backgroundColor: color }}
        ></div>
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-bold text-sm">
          {percentage}%
        </span>
      </div>
      <p className="mt-2 text-sm text-gray-600 text-center">{label}</p>
    </div>
  );
};

const dummyProgressData = {
  Day: [
    { label: "Rehab", percentage: 15, color: "#374151" },
    { label: "Meds", percentage: 98, color: "#374151" },
    { label: "Diet", percentage: 90, color: "#374151" },
    { label: "Mental", percentage: 20, color: "#374151" },
  ],
  Week: [
    { label: "Rehab", percentage: 66, color: "#374151" },
    { label: "Meds", percentage: 95, color: "#374151" },
    { label: "Diet", percentage: 87, color: "#374151" },
    { label: "Mental", percentage: 56, color: "#374151" },
  ],
  Month: [
    { label: "Rehab", percentage: 75, color: "#374151" },
    { label: "Meds", percentage: 92, color: "#374151" },
    { label: "Diet", percentage: 80, color: "#374151" },
    { label: "Mental", percentage: 65, color: "#374151" },
  ]
};


const TreatmentProgress: React.FC = () => {
  const timeframes = ['Day', 'Week', 'Month'] as const;
  type Timeframe = typeof timeframes[number];

  const [timeframe, setTimeframe] = useState<Timeframe>('Week');
  
  const handleTimeframeChange = () => {
    const currentIndex = timeframes.indexOf(timeframe);
    const nextIndex = (currentIndex + 1) % timeframes.length;
    setTimeframe(timeframes[nextIndex]);
  };

  const progressData = dummyProgressData[timeframe];

  return (
    <div className="bg-brand-surface p-6 rounded-3xl shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-brand-text">Treatment Progress</h3>
        <button 
            onClick={handleTimeframeChange}
            className="text-sm font-medium text-brand-primary bg-gray-100 px-3 py-1 rounded-full hover:bg-gray-200 transition"
        >
            {timeframe}
        </button>
      </div>
      <div className="flex justify-around items-end space-x-4">
        {progressData.map(data => (
          <ProgressBar key={data.label} {...data} />
        ))}
      </div>
    </div>
  );
};

export default TreatmentProgress;