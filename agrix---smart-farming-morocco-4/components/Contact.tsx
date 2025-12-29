
import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const revealRef = useReveal({ once: true });
  const WHATSAPP_NUMBER = "+212 649 49 53 74";
  const CONTACT_EMAIL = "a.youjile@agrixmaroc.com";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 bg-stone-50 dark:bg-[#0c0c0c] transition-colors duration-500 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/5 glow-soft rounded-full"></div>
      
      <div ref={revealRef} className="container mx-auto px-6 relative z-10 reveal">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div>
              <h2 className="text-[#a3e635] font-bold uppercase tracking-widest mb-4">Contact</h2>
              <h3 className="text-5xl md:text-7xl font-black text-stone-900 dark:text-white leading-[0.9] tracking-tighter">Ready to <br/><span className="gradient-text">Transform.</span></h3>
            </div>
            
            <p className="text-stone-500 dark:text-stone-400 text-xl font-medium leading-relaxed max-w-lg">
              Get in touch for custom IoT solutions, enterprise pricing for cooperatives, or technical support.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
              {[
                { icon: <Mail />, label: "Email", val: CONTACT_EMAIL, link: `mailto:${CONTACT_EMAIL}`, color: "text-[#a3e635]" },
                { icon: <Phone />, label: "Phone", val: "+212 522 00 00 00", link: "tel:+212522000000", color: "text-[#fbbf24]" },
                { icon: <MessageSquare />, label: "WhatsApp", val: WHATSAPP_NUMBER, link: `https://wa.me/${WHATSAPP_NUMBER.replace(/\s/g, '').replace('+', '')}`, color: "text-[#25D366]" },
                { icon: <MapPin />, label: "Casablanca", val: "Technopark Center", link: "#", color: "text-stone-400" }
              ].map((item, i) => (
                <a key={i} href={item.link} className="flex items-center gap-5 group transition-all">
                  <div className={`p-5 bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 rounded-2xl group-hover:bg-stone-100 dark:group-hover:bg-stone-800 transition-colors shadow-sm ${item.color}`}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-stone-400 dark:text-stone-500 uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-stone-900 dark:text-stone-200 font-black group-hover:text-black dark:group-hover:text-white transition-colors break-all md:break-normal">{item.val}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-stone-900/40 p-10 md:p-14 rounded-[3.5rem] border border-stone-100 dark:border-stone-800 backdrop-blur-sm shadow-2xl">
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-fadeIn">
                <CheckCircle2 className="w-20 h-20 text-[#a3e635] mb-6" />
                <h4 className="text-4xl font-black text-stone-900 dark:text-white mb-2">Message Sent!</h4>
                <p className="text-stone-500 dark:text-stone-400 font-medium">Our agronomists will contact you soon.</p>
                <button onClick={() => setIsSuccess(false)} className="mt-8 text-[#fbbf24] font-black border-b border-[#fbbf24] uppercase tracking-widest text-xs">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Name</label>
                    <input type="text" required className="w-full px-6 py-4 bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 rounded-2xl text-stone-900 dark:text-white placeholder-stone-400 focus:border-[#a3e635] focus:outline-none transition-all" placeholder="Ahmed Mansour" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Email</label>
                    <input type="email" required className="w-full px-6 py-4 bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 rounded-2xl text-stone-900 dark:text-white placeholder-stone-400 focus:border-[#a3e635] focus:outline-none transition-all" placeholder="ahmed@example.ma" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Message</label>
                  <textarea rows={5} required className="w-full px-6 py-4 bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 rounded-2xl text-stone-900 dark:text-white placeholder-stone-400 focus:border-[#fbbf24] focus:outline-none transition-all resize-none" placeholder="How can we help?"></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-black dark:bg-white text-white dark:text-black py-5 rounded-2xl font-black text-xl hover:bg-[#a3e635] hover:text-black transition-all flex items-center justify-center gap-4 disabled:opacity-50 shadow-xl"
                >
                  {isSubmitting ? <span className="animate-spin h-6 w-6 border-4 border-current border-t-transparent rounded-full"></span> : <Send className="w-6 h-6" />}
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
