import React from 'react';

// Define the navigation item type
type NavItem = 'Dashboard' | 'Records' | 'AI-assistant' | 'Support';

interface HeaderProps {
    activeItem: NavItem;
    onNavigate: (item: NavItem) => void;
}

const Header: React.FC<HeaderProps> = ({ activeItem, onNavigate }) => {
  const navItems: NavItem[] = ['Dashboard', 'Records', 'AI-assistant', 'Support'];

  return (
    <header className="bg-brand-surface p-4 flex justify-between items-center w-full">
      <div className="flex items-center space-x-4">
        <div className="text-2xl font-bold text-brand-primary flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
            </svg>
            HealthDash
        </div>
        <nav className="hidden md:flex items-center space-x-2 bg-gray-100 p-1 rounded-full">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => onNavigate(item)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                activeItem === item ? 'bg-white text-brand-primary shadow' : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center space-x-4">
        <button 
            onClick={() => alert('Notifications panel would open here.')}
            className="p-2 rounded-full hover:bg-gray-100"
            aria-label="View notifications"
        >
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
           </svg>
        </button>
        <div className="flex items-center space-x-2">
          <img src="https://picsum.photos/id/237/200/200" alt="User" className="w-10 h-10 rounded-full" />
          <span className="font-medium text-brand-text hidden sm:block">John Doe</span>
        </div>
      </div>
    </header>
  );
};

export default Header;