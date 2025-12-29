
import React, { useState, useEffect, useRef } from 'react';
import { Droplets, ScanFace, Radio, Activity, Zap, Cpu, Network } from 'lucide-react';

type SectionTheme = 'green' | 'amber' | 'blue';

const SensorShowcase: React.FC = () => {
  const [activeTheme, setActiveTheme] = useState<SectionTheme>('green');
  
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const options = { threshold: 0.4 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target === section1Ref.current) setActiveTheme('green');
          if (entry.target === section2Ref.current) setActiveTheme('amber');
          if (entry.target === section3Ref.current) setActiveTheme('blue');
        }
      });
    }, options);

    if (section1Ref.current) observer.observe(section1Ref.current);
    if (section2Ref.current) observer.observe(section2Ref.current);
    if (section3Ref.current) observer.observe(section3Ref.current);

    return () => observer.disconnect();
  }, []);

  const HardwareVisualization = ({ accentColor, isActive }: { accentColor: string, isActive: boolean }) => (
    <div className="relative group flex justify-center items-center py-16 px-8 transition-all duration-700">
      {/* Background Glow */}
      <div className={`absolute inset-0 rounded-full blur-[140px] opacity-10 transition-all duration-1000 ${isActive ? 'opacity-30 scale-110' : 'opacity-5 scale-90'}`} style={{ backgroundColor: accentColor }}></div>
      
      <div className="relative z-10 transition-transform duration-700 group-hover:scale-[1.05]">
        <svg width="350" height="550" viewBox="0 0 400 600" fill="none" className="w-full max-w-[280px] md:max-w-[350px] h-auto filter drop-shadow-[0_40px_80px_rgba(0,0,0,0.3)]">
          <defs>
            <linearGradient id="bodyGreen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38a169" />
              <stop offset="50%" stopColor="#48bb78" />
              <stop offset="100%" stopColor="#2f855a" />
            </linearGradient>
            <linearGradient id="darkCap" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1a535c" />
              <stop offset="100%" stopColor="#0a2a2f" />
            </linearGradient>
            <linearGradient id="probeBlack" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#171717" />
              <stop offset="100%" stopColor="#2d2d2d" />
            </linearGradient>
          </defs>

          {/* Slanted Branch (Y-shape) */}
          <g transform="rotate(45, 180, 240)">
            <path d="M150 120C150 110 160 100 170 100H230C240 100 250 110 250 120V260H150V120Z" fill="url(#bodyGreen)" />
            {/* Top Cap for Slanted Branch */}
            <path d="M145 100C145 85 160 75 175 75H225C240 75 255 85 255 100V110H145V100Z" fill="#2f855a" />
          </g>

          {/* Main Vertical Body */}
          <rect x="150" y="150" width="100" height="150" fill="url(#bodyGreen)" />
          
          {/* Main Top Cap */}
          <path d="M145 150C145 130 160 110 180 110H220C240 110 255 130 255 150V165H145V150Z" fill="#2f855a" />

          {/* "MAX DEPTH" Label Area */}
          <rect x="150" y="270" width="100" height="30" fill="#38a169" />
          <text x="200" y="285" textAnchor="middle" fill="#000" fontSize="8" fontFamily="Arial, sans-serif" fontWeight="bold" opacity="0.6">MAX DEPTH</text>
          <path d="M200 288L200 295M197 292L200 295L203 292" stroke="#000" strokeWidth="1" strokeLinecap="round" opacity="0.6" />

          {/* Black Ground Probe */}
          <rect x="165" y="300" width="70" height="250" rx="10" fill="url(#probeBlack)" />
          {/* Slit in the probe */}
          <rect x="192" y="325" width="16" height="180" rx="8" fill="#000" />
          {/* Pointed tip */}
          <path d="M165 540L200 570L235 540V530H165V540Z" fill="url(#probeBlack)" />

          {/* Active Status Pulse (Glow inside body) */}
          <circle cx="200" cy="225" r="30" fill={accentColor} fillOpacity={isActive ? "0.2" : "0"} className={isActive ? 'animate-pulse' : ''} />
        </svg>
      </div>
    </div>
  );

  return (
    <section id="tech" className="relative py-32 bg-white dark:bg-[#0c0c0c] overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-40">
          <div className="inline-flex items-center gap-2 bg-stone-100 dark:bg-stone-900 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-[#a3e635] mb-6 border border-stone-200 dark:border-stone-800">
            <Zap className="w-3 h-3" /> Hardware Ecosystem
          </div>
          <h2 className="text-5xl md:text-8xl font-black text-stone-900 dark:text-white leading-[0.9] tracking-tighter mb-8">
            Built for the <br />
            <span className={`transition-colors duration-700 ${activeTheme === 'green' ? 'text-[#a3e635]' : activeTheme === 'amber' ? 'text-[#fbbf24]' : 'text-blue-500'}`}>Modern Frontier.</span>
          </h2>
          <p className="text-xl text-stone-500 dark:text-stone-400 font-medium max-w-2xl mx-auto">
            Our Moroccan-engineered IoT sensors translate raw environmental signals into high-confidence farming decisions.
          </p>
        </div>

        <div className="space-y-48 md:space-y-80 relative">
          <div ref={section1Ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
            <div className="space-y-10 order-2 lg:order-1">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-[#a3e635]/10 rounded-2xl border border-[#a3e635]/20 text-[#a3e635]">
                  <Droplets size={32} />
                </div>
                <h3 className="text-4xl md:text-6xl font-black text-stone-900 dark:text-white italic tracking-tighter">Precision <br/>Hydrology.</h3>
              </div>
              <p className="text-xl text-stone-500 dark:text-stone-400 font-medium max-w-lg leading-relaxed">
                Multi-depth capacitance probes measure the volumetric water content across three soil horizons, feeding our irrigation AI.
              </p>
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-stone-50 dark:bg-stone-900/40 p-8 rounded-[2rem] border border-stone-100 dark:border-stone-800 shadow-sm">
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Efficiency</p>
                    <p className="text-3xl font-black text-[#a3e635]">+40%</p>
                 </div>
                 <div className="bg-stone-50 dark:bg-stone-900/40 p-8 rounded-[2rem] border border-stone-100 dark:border-stone-800 shadow-sm">
                    <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">Battery</p>
                    <p className="text-3xl font-black text-stone-800 dark:text-white">5 Years</p>
                 </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <HardwareVisualization accentColor="#a3e635" isActive={activeTheme === 'green'} />
            </div>
          </div>

          <div ref={section2Ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
            <div className="order-1 flex justify-center">
              <HardwareVisualization accentColor="#fbbf24" isActive={activeTheme === 'amber'} />
            </div>
            <div className="space-y-10 order-2">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-[#fbbf24]/10 rounded-2xl border border-[#fbbf24]/20 text-[#fbbf24]">
                  <ScanFace size={32} />
                </div>
                <h3 className="text-4xl md:text-6xl font-black text-stone-900 dark:text-white italic tracking-tighter">Cognitive <br/>Vision.</h3>
              </div>
              <p className="text-xl text-stone-500 dark:text-stone-400 font-medium max-w-lg leading-relaxed">
                On-device spectral analysis identifies pest onset and nutrient deficiencies with millisecond latency using Edge TPU technology.
              </p>
              <div className="flex flex-wrap gap-3">
                {[<Zap className="w-4 h-4"/>, <Cpu className="w-4 h-4"/>, <Network className="w-4 h-4"/>].map((icon, i) => (
                  <div key={i} className="w-14 h-14 rounded-2xl bg-stone-50 dark:bg-stone-900 flex items-center justify-center text-stone-400 border border-stone-200 dark:border-stone-800 hover:text-[#fbbf24] transition-colors">
                    {icon}
                  </div>
                ))}
                <span className="px-6 py-4 rounded-2xl bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-300 font-bold text-sm">Edge AI Integrated</span>
              </div>
            </div>
          </div>

          <div ref={section3Ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
            <div className="space-y-10 order-2 lg:order-1">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20 text-blue-500">
                  <Radio size={32} />
                </div>
                <h3 className="text-4xl md:text-6xl font-black text-stone-900 dark:text-white italic tracking-tighter">Atlas <br/>Mesh.</h3>
              </div>
              <p className="text-xl text-stone-500 dark:text-stone-400 font-medium max-w-lg leading-relaxed">
                Long-range LoRaWAN 2.1 protocol designed for the topographical complexities of the Ourika Valley and Souss regions.
              </p>
              <div className="p-8 rounded-[2.5rem] bg-blue-500/5 border border-blue-500/20">
                 <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Network Coverage</span>
                    <span className="text-blue-500 font-black">15km Radius</span>
                 </div>
                 <div className="h-2 w-full bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[92%]"></div>
                 </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <HardwareVisualization accentColor="#3b82f6" isActive={activeTheme === 'blue'} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SensorShowcase;
