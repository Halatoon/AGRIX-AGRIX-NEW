
import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';

export const AgrixLogo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M50 5L15 85H35L50 45L65 85H85L50 5Z" fill="url(#agrix_logo_grad)" />
    <path d="M50 45V85" stroke="white" strokeWidth="8" strokeLinecap="round" strokeOpacity="0.3" />
    <circle cx="50" cy="25" r="6" fill="#fbbf24" />
    <defs>
      <linearGradient id="agrix_logo_grad" x1="15" y1="5" x2="85" y2="85" gradientUnits="userSpaceOnUse">
        <stop stopColor="#a3e635" />
        <stop offset="1" stopColor="#84cc16" />
      </linearGradient>
    </defs>
  </svg>
);

interface NavbarProps {
  onOpenAppModal: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  onGoToApp: () => void;
  onNavigate: (id: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenAppModal, isDarkMode, toggleTheme, onGoToApp, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Workflow', id: 'how-it-works' },
    { name: 'Technology', id: 'tech' },
    { name: 'Ordering', id: 'order' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled ? 'py-3 px-6' : 'py-6 px-6'}`}>
      <div className={`container mx-auto px-6 flex items-center justify-between transition-all duration-500 ${isScrolled ? 'glass-dark rounded-[2rem] py-3 shadow-lg' : 'bg-transparent py-0'}`}>
        <button onClick={() => onNavigate('home')} className="flex items-center gap-3 group">
          <AgrixLogo className="w-10 h-10 group-hover:scale-110 transition-transform duration-500" />
          <span className="text-2xl font-black tracking-tighter text-stone-900 dark:text-white">Agrix</span>
        </button>

        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => (
            <button 
              key={link.id} 
              onClick={() => onNavigate(link.id)} 
              className={`text-sm font-bold transition-all uppercase tracking-widest relative group py-2 ${activeSection === link.id ? 'text-[#a3e635]' : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'}`}
            >
              {link.name}
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#fbbf24] transition-all duration-300 ${activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
          ))}
          
          <button 
            onClick={toggleTheme}
            className="p-3 rounded-2xl bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:text-black dark:hover:text-white transition-all shadow-sm ml-2"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button 
            onClick={onGoToApp}
            className="bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-2xl font-bold hover:bg-[#a3e635] hover:text-black transition-all duration-300 flex items-center gap-2 ml-4 shadow-lg"
          >
            Go to App
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <button 
          className="md:hidden w-10 h-10 flex items-center justify-center bg-stone-100 dark:bg-stone-800 rounded-xl text-stone-900 dark:text-stone-100"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div className={`md:hidden absolute top-0 left-0 bottom-0 w-[80%] bg-white dark:bg-[#0c0c0c] border-r border-stone-200 dark:border-stone-800 shadow-2xl z-[101] p-8 flex flex-col transition-transform duration-500 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center gap-2 mb-12">
          <AgrixLogo className="w-10 h-10" />
          <span className="text-2xl font-black text-stone-900 dark:text-white">Agrix</span>
        </div>
        <div className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <button 
              key={link.id} 
              className="text-2xl font-black text-left text-stone-500 dark:text-stone-300 hover:text-[#a3e635] transition-colors"
              onClick={() => { onNavigate(link.id); setIsMobileMenuOpen(false); }}
            >
              {link.name}
            </button>
          ))}
        </div>
        <button 
          onClick={() => { onGoToApp(); setIsMobileMenuOpen(false); }}
          className="mt-auto bg-[#a3e635] text-black px-6 py-5 rounded-[1.5rem] font-black text-xl w-full"
        >
          Go to App
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
