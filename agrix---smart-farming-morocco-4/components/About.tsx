
import React from 'react';
import { useReveal } from '../hooks/useReveal';

const About: React.FC = () => {
  const revealRef = useReveal({ once: true });
  
  const aboutItems = [
    {
      title: "Local Expertise",
      desc: "Engineered specifically for Moroccan soil types and climatic conditions.",
      icon: "🇲🇦",
      highlight: 'green',
      glow: 'shadow-lg dark:shadow-[0_0_40px_rgba(163,230,53,0.1)]'
    },
    {
      title: "Sustainability First",
      desc: "Our primary metric is water conservation and chemical reduction.",
      icon: "🌱",
      highlight: 'orange',
      glow: 'shadow-lg dark:shadow-[0_0_40px_rgba(251,191,36,0.1)]'
    },
    {
      title: "Inclusive Design",
      desc: "Intuitive interfaces and WhatsApp integration for all tech skill levels.",
      icon: "🤝",
      highlight: 'stone',
      glow: 'shadow-md dark:shadow-none'
    }
  ];

  return (
    <section id="about" className="py-32 transition-colors duration-500 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h2 className="text-[#fbbf24] font-bold uppercase tracking-widest mb-4 animate-slide-up">Our Mission</h2>
          <h3 className="text-4xl md:text-[5rem] font-black text-stone-900 dark:text-white mb-8 tracking-tighter leading-[0.9] animate-slide-up">Rooted in Moroccan Soil. <br/><span className="gradient-text italic">Growing for the Future.</span></h3>
          <p className="text-xl text-stone-500 dark:text-stone-400 leading-relaxed font-medium animate-slide-up">
            Agrix blends deep agronomic knowledge with world-class IoT engineering to help farmers thrive in a changing climate.
          </p>
        </div>

        <div 
          ref={revealRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-reveal"
        >
          {aboutItems.map((item, i) => (
            <div 
              key={i} 
              className={`relative px-12 py-20 rounded-[4rem] transition-all duration-700 group flex flex-col h-full bg-stone-50/50 dark:bg-stone-900/40 border border-stone-200 dark:border-stone-800 hover:bg-white dark:hover:bg-stone-900/60 hover:border-[#fbbf24]/30 ${item.glow} hover:scale-[1.03]`}
            >
              <div className="text-6xl mb-12 transform group-hover:scale-125 transition-transform duration-700 origin-left">
                {item.icon}
              </div>

              <div className="space-y-6">
                <h4 className={`text-3xl font-black leading-tight tracking-tight
                  ${item.highlight === 'green' ? 'text-[#a3e635]' : item.highlight === 'orange' ? 'text-[#fbbf24]' : 'text-stone-800 dark:text-stone-100'}
                `}>
                  {item.title}
                </h4>
                <p className="text-stone-500 dark:text-stone-400 font-medium text-lg leading-relaxed group-hover:text-stone-900 dark:group-hover:text-stone-300 transition-colors">
                  {item.desc}
                </p>
              </div>

              <div className={`absolute top-12 right-12 w-3 h-3 rounded-full animate-pulse
                ${item.highlight === 'green' ? 'bg-[#a3e635]' : item.highlight === 'orange' ? 'bg-[#fbbf24]' : 'bg-stone-400 dark:bg-stone-600'}
              `}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
