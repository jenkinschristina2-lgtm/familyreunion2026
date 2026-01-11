
import React from 'react';
import { FAMILY_NAME } from '../constants';

interface NavigationProps {
  onNavigate: (section: string) => void;
  activeSection: string;
}

const Navigation: React.FC<NavigationProps> = ({ onNavigate, activeSection }) => {
  const links = [
    { id: 'home', label: 'Home' },
    { id: 'schedule', label: 'Events' },
    { id: 'registration', label: 'Register' },
    { id: 'payment', label: 'Payments' },
    { id: 'concierge', label: 'Ask AI' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-teal-50/90 backdrop-blur-md border-b border-teal-100 py-4 px-6 flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-inner">
          EJ
        </div>
        <span className="font-bold text-lg hidden md:block text-teal-900 tracking-tight">{FAMILY_NAME}</span>
      </div>
      <div className="flex space-x-6 overflow-x-auto">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => onNavigate(link.id)}
            className={`text-sm font-semibold transition-colors whitespace-nowrap px-2 py-1 rounded-md ${
              activeSection === link.id ? 'text-teal-700 bg-teal-100/50' : 'text-stone-500 hover:text-teal-600'
            }`}
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
