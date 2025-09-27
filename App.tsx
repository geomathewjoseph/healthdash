import React, { useState } from 'react';
import Header from './components/Header';
import ChatbotButton from './components/ChatbotButton';
import Chatbot from './components/Chatbot';
import DashboardPage from './components/DashboardPage';
import RecordsPage from './components/RecordsPage';
import AIAssistantPage from './components/AIAssistantPage';
import SupportPage from './components/SupportPage';

type Page = 'Dashboard' | 'Records' | 'AI-assistant' | 'Support';

const App: React.FC = () => {
    const [isChatbotOpen, setIsChatbotOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState<Page>('Dashboard');

    const toggleChatbot = () => {
        setIsChatbotOpen(prev => !prev);
    }

    const handleNavigate = (page: Page) => {
        setCurrentPage(page);
        if (page === 'AI-assistant') {
            setIsChatbotOpen(true);
        }
    };

    const renderPage = () => {
        switch (currentPage) {
            case 'Dashboard':
                return <DashboardPage />;
            case 'Records':
                return <RecordsPage />;
            case 'AI-assistant':
                return <AIAssistantPage />;
            case 'Support':
                return <SupportPage />;
            default:
                return <DashboardPage />;
        }
    };
    
    return (
        <div className="bg-brand-background min-h-screen font-sans text-brand-text">
            <Header activeItem={currentPage} onNavigate={handleNavigate} />
            <main className="p-4 md:p-8">
                {renderPage()}
            </main>
            <Chatbot isOpen={isChatbotOpen} />
            <ChatbotButton onClick={toggleChatbot} isOpen={isChatbotOpen} />
        </div>
    );
};

export default App;