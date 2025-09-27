import React from 'react';

const Appointments: React.FC = () => {
    return (
        <button 
            onClick={() => alert('Viewing appointment details...')}
            className="relative w-full text-left bg-brand-surface p-6 rounded-3xl shadow-sm overflow-hidden h-full flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
        >
            <div 
                className="absolute -top-10 -right-10 w-40 h-40 bg-gray-100 rounded-full opacity-50"
            ></div>
            <div className="relative z-10">
                <h3 className="text-xl font-bold text-brand-text">Upcoming Appointment</h3>
                <p className="text-gray-500 mt-1">Your next scheduled visit.</p>
            </div>
            <div className="relative z-10 mt-4 bg-white/70 backdrop-blur-sm p-4 rounded-xl border border-gray-200">
                <p className="font-bold text-lg text-brand-text">Cardiology Check-up</p>
                <p className="text-gray-600">with Dr. Emily Carter</p>
                <div className="mt-3 flex items-center space-x-2 text-gray-700">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    </svg>
                    <span>Tomorrow, 10:30 AM</span>
                </div>
            </div>
        </button>
    )
}

export default Appointments;