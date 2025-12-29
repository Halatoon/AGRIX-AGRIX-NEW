
import React from 'react';
import { Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';

interface FooterProps {
  onNavigate: (id: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="pt-24 pb-12 transition-colors duration-500 relative z-10 border-t border-stone-100 dark:border-stone-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 gap-8">
          <div className="flex items-center gap-4">
             <div className="relative w-10 h-10">
              <div className="absolute w-5 h-7 bg-[#a3e635] rounded-tl-[100%] rounded-br-[100%] rotate-[-15deg] shadow-[0_0_15px_rgba(163,230,53,0.3)]"></div>
              <div className="absolute right-0 bottom-0 w-4 h-5 bg-[#fbbf24] rounded-tl-[100%] rounded-br-[100%] rotate-[15deg] shadow-[0_0_15px_rgba(251,191,36,0.3)]"></div>
            </div>
            <span className="text-3xl font-black text-stone-900 dark:text-white tracking-tighter">Agrix</span>
          </div>

          <div className="flex items-center gap-8">
            <a href="#" className="text-stone-400 hover:text-[#fbbf24] transition-all hover:scale-110"><Twitter className="w-6 h-6" /></a>
            <a href="#" className="text-stone-400 hover:text-[#a3e635] transition-all hover:scale-110"><Linkedin className="w-6 h-6" /></a>
            <a href="#" className="text-stone-400 hover:text-stone-900 dark:hover:text-white transition-all hover:scale-110"><Instagram className="w-6 h-6" /></a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div>
            <h5 className="font-black text-stone-900 dark:text-white mb-8 uppercase text-[10px] tracking-[0.3em]">Platform</h5>
            <ul className="space-y-4 text-stone-500 dark:text-stone-400 text-sm font-bold">
              <li><button onClick={() => onNavigate('tech')} className="hover:text-[#a3e635] transition-colors">IoT Sensors</button></li>
              <li><button onClick={() => onNavigate('app')} className="hover:text-[#a3e635] transition-colors">Cloud Dashboard</button></li>
              <li><button onClick={() => onNavigate('tech')} className="hover:text-[#a3e635] transition-colors">Mobile Vision AI</button></li>
            </ul>
          </div>
          <div>
            <h5 className="font-black text-stone-900 dark:text-white mb-8 uppercase text-[10px] tracking-[0.3em]">Company</h5>
            <ul className="space-y-4 text-stone-500 dark:text-stone-400 text-sm font-bold">
              <li><button onClick={() => onNavigate('about')} className="hover:text-[#a3e635] transition-colors">Our Mission</button></li>
              <li><button className="hover:text-[#a3e635] transition-colors">Sustainability</button></li>
              <li><button className="hover:text-[#a3e635] transition-colors">Career</button></li>
            </ul>
          </div>
          <div>
            <h5 className="font-black text-stone-900 dark:text-white mb-8 uppercase text-[10px] tracking-[0.3em]">Support</h5>
            <ul className="space-y-4 text-stone-500 dark:text-stone-400 text-sm font-bold">
              <li><button onClick={() => onNavigate('contact')} className="hover:text-[#a3e635] transition-colors">Help Center</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-[#a3e635] transition-colors">Sales</button></li>
              <li><button className="hover:text-[#a3e635] transition-colors">Knowledge Base</button></li>
            </ul>
          </div>
          <div>
            <h5 className="font-black text-stone-900 dark:text-white mb-8 uppercase text-[10px] tracking-[0.3em]">Legal</h5>
            <ul className="space-y-4 text-stone-500 dark:text-stone-400 text-sm font-bold">
              <li><button className="hover:text-[#a3e635] transition-colors">Privacy Policy</button></li>
              <li><button className="hover:text-[#a3e635] transition-colors">Terms of Service</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-stone-100 dark:border-stone-800 text-stone-400 dark:text-stone-600 text-[10px] flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="uppercase tracking-[0.2em] font-black">Agrix © {new Date().getFullYear()} — Engineering for Moroccan Agriculture</p>
          <div className="flex gap-6 items-center">
             <span className="flex items-center gap-2 font-black">Built in 🇲🇦 with <span className="text-[#fbbf24]">Solar Power</span></span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
