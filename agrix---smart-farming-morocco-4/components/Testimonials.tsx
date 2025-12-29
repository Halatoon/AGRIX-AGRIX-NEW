
import React from 'react';
import { Star } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const Testimonials: React.FC = () => {
  const revealRef = useReveal({ once: true });
  
  const reviews = [
    {
      name: "Omar El Fassi",
      role: "Saffron Cooperative Manager",
      text: "Since using Agrix, our saffron yields in Taliouine have increased by 15%. The disease detection saved our harvest last winter.",
      img: "https://picsum.photos/id/64/100/100"
    },
    {
      name: "Zineb Benjelloun",
      role: "Home Gardener, Casablanca",
      text: "I used to overwater my balcony plants. Now the Agrix WhatsApp alerts tell me exactly when to irrigate. My lemon tree has never looked better!",
      img: "https://picsum.photos/id/65/100/100"
    },
    {
      name: "Youssef Agadir",
      role: "Tomato Producer",
      text: "The precision of the irrigation recommendations is unmatched. We've reduced our water bill by 40% in just one season. Truly revolutionary for Morocco.",
      img: "https://picsum.photos/id/91/100/100"
    }
  ];

  return (
    <section id="community" className="py-32 bg-white dark:bg-[#0c0c0c] transition-colors duration-500 overflow-hidden">
      <div ref={revealRef} className="container mx-auto px-6 reveal">
        <div className="text-center mb-24">
          <h2 className="text-[#a3e635] font-bold uppercase tracking-widest mb-4">Community</h2>
          <h3 className="text-4xl md:text-6xl font-black text-stone-900 dark:text-white tracking-tight">Trusted by Local <span className="gradient-text">Growers.</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-reveal active">
          {reviews.map((rev, i) => (
            <div key={i} className="bg-stone-50 dark:bg-stone-900/40 p-12 rounded-[4rem] border border-stone-100 dark:border-stone-800 flex flex-col h-full hover:bg-white dark:hover:bg-stone-900/60 hover:border-[#fbbf24]/30 transition-all duration-500 group shadow-sm hover:shadow-xl">
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-[#fbbf24] text-[#fbbf24]" />)}
              </div>
              <p className="text-stone-500 dark:text-stone-400 leading-relaxed mb-10 flex-grow text-xl italic font-medium group-hover:text-stone-900 dark:group-hover:text-white transition-colors">"{rev.text}"</p>
              <div className="flex items-center gap-5">
                <img src={rev.img} alt={rev.name} className="w-16 h-16 rounded-[1.5rem] object-cover shadow-lg group-hover:scale-105 transition-transform border border-stone-100 dark:border-stone-800" />
                <div>
                  <h4 className="font-black text-stone-900 dark:text-white text-lg">{rev.name}</h4>
                  <p className="text-[10px] text-stone-400 dark:text-stone-500 font-black uppercase tracking-widest">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
