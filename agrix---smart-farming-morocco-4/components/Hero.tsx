
import React from 'react';
import { ArrowRight, ShoppingCart, MessageCircle, ChevronRight, Sun, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenAppModal: () => void;
  onGoToDashboard: () => void;
  onScrollToOrder: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenAppModal, onGoToDashboard, onScrollToOrder }) => {
  const WHATSAPP_NUMBER = "+212649495374";
  
  const handleWhatsAppHeroOrder = () => {
    const text = encodeURIComponent("Hello Agrix! I'm interested in ordering your smart sensors. Please contact me.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${text}`, '_blank');
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden transition-colors duration-500">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative z-10 space-y-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 bg-stone-100 dark:bg-stone-900/40 border border-stone-200 dark:border-white/5 px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest text-[#a3e635] w-fit">
              <span className="flex h-2 w-2 rounded-full bg-[#a3e635]"></span>
              Next-Gen Agritech Morocco
            </div>
            
            <h1 className="text-6xl lg:text-[7.5rem] font-black text-stone-900 dark:text-white leading-[0.9] tracking-tighter">
              Cultivate <br /> the <span className="gradient-text italic">Future.</span>
            </h1>
            
            <p className="text-xl text-stone-500 dark:text-stone-400 max-w-lg leading-relaxed font-medium">
              AI-powered precision for every acre. Maximize yield, minimize water waste, and secure your harvest with Moroccan-made IoT sensors.
            </p>
          </div>
          
          <div className="flex flex-col gap-5 pt-2">
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onScrollToOrder}
                className="flex items-center justify-center gap-3 bg-black dark:bg-white text-white dark:text-black px-10 py-5 rounded-[1.5rem] font-black text-lg hover:bg-[#a3e635] hover:text-black transition-all duration-300 shadow-xl"
              >
                <ShoppingCart className="w-5 h-5" />
                Get Sensors
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button 
                onClick={handleWhatsAppHeroOrder}
                className="flex items-center justify-center gap-3 bg-emerald-950/20 dark:bg-emerald-900/10 border border-emerald-500/20 text-emerald-600 dark:text-[#25D366] px-8 py-5 rounded-[1.5rem] font-black text-lg hover:bg-[#25D366] hover:text-white transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </button>
            </div>

            <button 
              onClick={onGoToDashboard}
              className="w-fit flex items-center justify-center gap-3 bg-stone-100 dark:bg-white/5 text-stone-600 dark:text-stone-200 border border-stone-200 dark:border-white/10 px-8 py-4 rounded-2xl font-black text-lg hover:text-black dark:hover:text-white transition-all duration-300"
            >
              Agrix Dashboard
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-8 md:gap-12 pt-8">
            <div className="flex flex-col">
              <p className="text-4xl md:text-5xl font-black text-[#a3e635]">40%</p>
              <p className="text-[10px] text-stone-500 font-black uppercase tracking-[0.25em] mt-2">Water Saved</p>
            </div>
            <div className="w-[1px] h-12 bg-stone-200 dark:bg-stone-800/30"></div>
            <div className="flex flex-col">
              <p className="text-4xl md:text-5xl font-black text-[#fbbf24]">25%</p>
              <p className="text-[10px] text-stone-500 font-black uppercase tracking-[0.25em] mt-2">Yield Growth</p>
            </div>
            <div className="w-[1px] h-12 bg-stone-200 dark:bg-stone-800/30"></div>
            <div className="flex flex-col">
              <p className="text-4xl md:text-5xl font-black text-stone-400 dark:text-stone-500">100%</p>
              <p className="text-[10px] text-stone-500 font-black uppercase tracking-[0.25em] mt-2">Local Parts</p>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative z-10 w-full max-w-lg">
            <div className="relative rounded-[4rem] overflow-hidden shadow-2xl border border-stone-200 dark:border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1628352081506-83c43123ed6d?q=80&w=800&auto=format&fit=crop" 
                alt="Agrix Tech" 
                className="w-full h-[650px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/90 dark:from-[#0c0c0c] via-transparent to-transparent opacity-90"></div>
            </div>
            
            <div className="absolute -top-8 -left-8 glass-dark p-6 rounded-[2.5rem] shadow-2xl z-20 border border-[#a3e635]/20 flex items-center gap-4">
              <div className="w-12 h-12 bg-[#a3e635] rounded-2xl flex items-center justify-center text-black shadow-lg">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-black text-stone-500 uppercase tracking-widest">Efficiency</p>
                <p className="text-xl font-black text-[#a3e635]">98.2% Optimal</p>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-4 glass-dark p-7 rounded-[2.5rem] shadow-2xl z-20 border border-[#fbbf24]/20">
              <div className="flex items-center gap-3 mb-2">
                <Sun className="w-5 h-5 text-[#fbbf24]" />
                <p className="text-xs font-black text-stone-500 uppercase tracking-widest">Environment</p>
              </div>
              <p className="text-lg font-black text-stone-900 dark:text-white leading-tight">Irrigation needed <br/>in 4 hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
