import React from 'react';

const AIAssistantPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto text-center py-16">
      <h1 className="text-4xl font-bold text-brand-text mb-4">AI Assistant</h1>
      <p className="text-lg text-gray-600 mb-8">
        Your virtual assistant, MediBot, is here to help you navigate hospital services.
        Ask questions about visiting hours, department locations, parking, and more.
      </p>
      <div className="bg-brand-surface p-8 rounded-2xl shadow-sm">
        <h2 className="text-2xl font-semibold text-brand-text">Ready to Chat?</h2>
        <p className="text-gray-500 mt-2">
            Click the chat bubble icon at the bottom-right corner of your screen to start a conversation with MediBot.
        </p>
      </div>
    </div>
  );
};

export default AIAssistantPage;