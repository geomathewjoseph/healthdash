import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { runChat } from '../services/geminiService';
import { SendIcon, UserIcon, MediBotIcon, LightbulbIcon } from '../constants';

interface ChatbotProps {
  isOpen: boolean;
}

const Chatbot: React.FC<ChatbotProps> = ({ isOpen }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! I'm MediBot, your virtual assistant for St. Juniper's Hospital. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [isQuestionsOpen, setIsQuestionsOpen] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const questionsRef = useRef<HTMLDivElement>(null);

  const commonQuestions = [
    'What are the visiting hours?',
    'Where is the nearest parking?',
    'Where is the Cardiology department?',
    'How can I schedule an appointment?'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);
  
  // Effect for handling clicks outside the questions dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (questionsRef.current && !questionsRef.current.contains(event.target as Node)) {
        setIsQuestionsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [questionsRef]);


  const handleScroll = () => {
    const container = chatContainerRef.current;
    if (container) {
      // Show button if user is scrolled up more than a certain threshold (e.g., 50px)
      const isScrolledUp = container.scrollHeight - container.scrollTop > container.clientHeight + 50;
      setShowScrollButton(isScrolledUp);
    }
  };

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await runChat(input);
      const modelMessage: Message = { role: 'model', text: responseText };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      const errorMessage: Message = { role: 'model', text: "Sorry, something went wrong. Please try again." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const handleQuestionClick = (question: string) => {
    setInput(question);
    setIsQuestionsOpen(false);
  };

  return (
    <div className={`fixed bottom-28 right-8 w-96 h-[60vh] bg-white rounded-2xl shadow-2xl flex flex-col transition-all duration-300 ease-in-out z-40 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
      <header className="bg-gradient-to-r from-brand-gradient-from to-brand-gradient-to text-white p-4 rounded-t-2xl">
        <h2 className="text-lg font-semibold">St. Juniper's AI Assistant</h2>
      </header>
      
      <div ref={chatContainerRef} onScroll={handleScroll} className="flex-1 p-4 overflow-y-auto bg-gray-50 relative">
        <div className="flex flex-col space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              {msg.role === 'model' && <div className="text-brand-primary flex-shrink-0"><MediBotIcon /></div>}
              {msg.role === 'user' && <div className="text-brand-primary flex-shrink-0"><UserIcon /></div>}
              <div className={`max-w-xs p-3 rounded-xl ${msg.role === 'user' ? 'bg-brand-interactive text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                <p className="text-sm">{msg.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start space-x-3">
               <div className="text-brand-primary flex-shrink-0"><MediBotIcon /></div>
              <div className="max-w-xs p-3 rounded-lg bg-gray-200 text-gray-800">
                <div className="flex items-center space-x-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        {showScrollButton && (
            <button
                onClick={scrollToBottom}
                className="absolute bottom-4 right-1/2 translate-x-1/2 bg-white text-brand-primary rounded-full p-2 shadow-md hover:bg-gray-100 transition-opacity animate-fade-in"
                aria-label="Scroll to bottom"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>
        )}
      </div>
      
      <footer className="p-4 border-t border-gray-200 relative">
        {isQuestionsOpen && (
            <div className="absolute bottom-full left-4 right-4 mb-2 p-2 bg-white rounded-lg shadow-lg border border-gray-100 animate-fade-in-up">
                <p className="text-xs font-semibold text-gray-500 px-2 pb-1">Common Questions</p>
                <div className="flex flex-col space-y-1">
                    {commonQuestions.map((q, i) => (
                        <button
                            key={i}
                            onClick={() => handleQuestionClick(q)}
                            className="text-left text-sm text-brand-text p-2 rounded-md hover:bg-gray-100 transition-colors"
                        >
                            {q}
                        </button>
                    ))}
                </div>
            </div>
        )}
        <div className="relative" ref={questionsRef}>
          <button
            onClick={() => setIsQuestionsOpen(prev => !prev)}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-brand-primary transition-colors z-10"
            aria-label="Show common questions"
          >
            <LightbulbIcon />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask something..."
            className="w-full pl-12 pr-12 py-2 bg-white text-brand-text placeholder-gray-500 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-interactive"
            disabled={isLoading}
          />
          <button onClick={handleSend} disabled={isLoading} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-gradient-to-br from-brand-gradient-from to-brand-gradient-to text-white hover:opacity-90 disabled:bg-gray-400 disabled:bg-none transition-opacity">
            <SendIcon />
          </button>
        </div>
      </footer>
        <style>{`
            @keyframes fade-in {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            .animate-fade-in {
                animation: fade-in 0.2s ease-in-out;
            }
             @keyframes fade-in-up {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in-up {
                animation: fade-in-up 0.2s ease-out;
            }
        `}</style>
    </div>
  );
};

export default Chatbot;