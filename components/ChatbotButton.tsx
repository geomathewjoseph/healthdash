import React from 'react';
import { BotIcon, CloseIcon } from '../constants';

interface ChatbotButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

const ChatbotButton: React.FC<ChatbotButtonProps> = ({ onClick, isOpen }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-8 right-8 bg-brand-primary text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transform hover:scale-110 transition-transform duration-200 focus:outline-none z-50 hover:bg-brand-accent"
      aria-label="Toggle Chatbot"
    >
      {isOpen ? <CloseIcon /> : <BotIcon />}
    </button>
  );
};

export default ChatbotButton;