
import React, { useState } from 'react';
import { Smartphone, Globe, BellRing, MessageSquare } from 'lucide-react';

interface AppSectionProps {
  onOpenDashboard: () => void;
}

const AppSection: React.FC<AppSectionProps> = ({ onOpenDashboard }) => {
  const [email, setEmail] = useState('');
  const [notified, setNotified] = useState(false);

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    setNotified(true);
    setTimeout(() => setNotified(false), 5000);
  };

  return (
    <section id="app" className="py-24 transition-colors duration-500 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <h2 className="text-[#fbbf24] font-bold uppercase tracking-widest">Digital Ecosystem</h2>
            <h3 className="text-4xl md:text-6xl font-black text-stone-900 dark:text-white leading-tight">Your Farm, <br /><span className="text-[#a3e635]">In Your Pocket.</span></h3>
            <p className="text-xl text-stone-500 dark:text-stone-400 leading-relaxed font-medium">
              Access Agrix however you prefer. From real-time desktop dashboards to simple WhatsApp status updates, we've built a multi-channel experience designed for the field.
            </p>

            <div className="flex items-center gap-4 p-6 bg-stone-50 dark:bg-stone-900/30 rounded-3xl border border-stone-100 dark:border-stone-800 shadow-sm transition-all">
              <div className="bg-[#a3e635]/10 p-4 rounded-2xl">
                <MessageSquare className="text-[#a3e635]" />
              </div>
              <div>
                <p className="font-black text-stone-900 dark:text-white">WhatsApp-first onboarding</p>
                <a href="https://wa.me/212649495374" className="text-sm text-[#a3e635] font-black hover:underline uppercase tracking-wider">Start on WhatsApp →</a>
              </div>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {/* Web App Card */}
            <div className="bg-stone-50 dark:bg-stone-900/40 p-10 rounded-[3rem] shadow-xl border border-stone-100 dark:border-stone-800 flex flex-col items-center text-center group hover:scale-[1.02] transition-transform duration-500">
              <div className="w-20 h-20 bg-blue-500/10 text-blue-500 rounded-3xl flex items-center justify-center mb-8 border border-blue-500/20">
                <Globe className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-black text-stone-900 dark:text-white mb-2">Web Application</h4>
              <p className="text-stone-500 text-sm mb-8 font-bold uppercase tracking-widest">Full Browser Experience</p>
              <button 
                onClick={onOpenDashboard}
                className="w-full bg-black dark:bg-white text-white dark:text-black py-4 rounded-2xl font-black hover:bg-[#a3e635] hover:text-black transition-all text-center shadow-lg"
              >
                Open Dashboard
              </button>
            </div>

            {/* Mobile Card */}
            <div className="bg-stone-50/50 dark:bg-stone-900/20 p-10 rounded-[3rem] border-2 border-dashed border-stone-200 dark:border-stone-800 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-stone-200 dark:bg-stone-800 text-stone-400 dark:text-stone-600 rounded-2xl flex items-center justify-center mb-6">
                <Smartphone className="w-8 h-8" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <h4 className="text-xl font-black text-stone-400 dark:text-stone-700">Mobile Apps</h4>
                <span className="bg-stone-200 dark:bg-stone-800 text-stone-500 dark:text-stone-400 text-[10px] px-3 py-1 rounded-full uppercase font-black">Coming Soon</span>
              </div>
              <p className="text-stone-400 text-sm mb-8 leading-tight font-medium">Native iOS & Android apps in final testing.</p>
              
              <div className="space-y-3 w-full opacity-40">
                <button disabled className="w-full bg-stone-200 dark:bg-stone-800 text-stone-500 py-3 rounded-2xl font-black text-xs uppercase cursor-not-allowed">Android</button>
                <button disabled className="w-full bg-stone-200 dark:bg-stone-800 text-stone-500 py-3 rounded-2xl font-black text-xs uppercase cursor-not-allowed">iOS (Beta)</button>
              </div>

              {/* Email Capture */}
              <div className="mt-10 pt-8 border-t border-stone-200 dark:border-stone-800 w-full text-left">
                <p className="text-[10px] font-black text-stone-400 dark:text-stone-500 uppercase mb-4 text-center tracking-widest">Waitlist Notification</p>
                {notified ? (
                   <p className="text-xs text-[#a3e635] font-black text-center">Success! We'll notify you.</p>
                ) : (
                  <form onSubmit={handleNotify} className="relative">
                    <input 
                      type="email" required
                      className="w-full bg-white dark:bg-black border border-stone-200 dark:border-stone-800 px-5 py-3 rounded-xl text-sm pr-14 text-stone-900 dark:text-white focus:outline-none focus:border-[#fbbf24] transition-all"
                      placeholder="Your email..."
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                    />
                    <button type="submit" className="absolute right-2 top-2 bg-[#fbbf24] text-black p-2 rounded-lg hover:bg-[#a3e635] transition-colors">
                      <BellRing className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppSection;
