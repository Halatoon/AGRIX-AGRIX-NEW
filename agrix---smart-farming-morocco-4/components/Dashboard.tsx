
import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Droplets, 
  Wind, 
  Thermometer, 
  Activity, 
  LogOut, 
  Sun, 
  Moon, 
  Map as MapIcon, 
  Bell, 
  Settings,
  AlertTriangle,
  CheckCircle2,
  Navigation,
  Layers,
  Zap,
  Cpu
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { AgrixLogo } from './Navbar';

interface DashboardProps {
  onBack: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

interface SensorNode {
  id: string;
  x: number;
  y: number;
  status: 'healthy' | 'warning' | 'critical';
  moisture: number;
  temp: number;
}

const Dashboard: React.FC<DashboardProps> = ({ onBack, isDarkMode, toggleTheme }) => {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [selectedSensor, setSelectedSensor] = useState<SensorNode | null>(null);
  
  const [liveData, setLiveData] = useState(() => {
    const initial = [];
    const now = Date.now();
    for (let i = 0; i < 20; i++) {
      initial.push({
        time: new Date(now - (20 - i) * 5000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        moisture: 30 + Math.random() * 5,
        temperature: 24 + Math.random() * 4,
      });
    }
    return initial;
  });

  const [sensors, setSensors] = useState<SensorNode[]>([
    { id: 'SN-A1', x: 20, y: 30, status: 'healthy', moisture: 34.2, temp: 24.1 },
    { id: 'SN-A2', x: 45, y: 25, status: 'healthy', moisture: 31.8, temp: 25.4 },
    { id: 'SN-A3', x: 75, y: 35, status: 'warning', moisture: 18.5, temp: 28.2 },
    { id: 'SN-A4', x: 30, y: 65, status: 'healthy', moisture: 35.1, temp: 23.9 },
    { id: 'SN-A5', x: 60, y: 70, status: 'healthy', moisture: 33.4, temp: 24.5 },
    { id: 'SN-A6', x: 85, y: 80, status: 'critical', moisture: 12.1, temp: 31.2 },
  ]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    const dataStream = setInterval(() => {
      setLiveData(prev => {
        const lastPoint = prev[prev.length - 1];
        const nextPoint = {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          moisture: Math.max(20, Math.min(45, lastPoint.moisture + (Math.random() - 0.5) * 1.5)),
          temperature: Math.max(18, Math.min(35, lastPoint.temperature + (Math.random() - 0.5) * 0.8)),
        };
        return [...prev.slice(1), nextPoint];
      });
      setSensors(prev => prev.map(s => ({
        ...s,
        moisture: Math.max(10, Math.min(50, s.moisture + (Math.random() - 0.5) * 0.5)),
        temp: Math.max(15, Math.min(40, s.temp + (Math.random() - 0.5) * 0.2)),
      })));
    }, 3000);

    return () => {
      clearInterval(timer);
      clearInterval(dataStream);
    };
  }, []);

  const latestStats = useMemo(() => {
    const last = liveData[liveData.length - 1];
    return [
      { label: "Avg Moisture", val: `${last.moisture.toFixed(1)}%`, icon: <Droplets />, color: "text-[#a3e635]", sub: "Optimal" },
      { label: "Avg Temp", val: `${last.temperature.toFixed(1)}°C`, icon: <Thermometer />, color: "text-[#fbbf24]", sub: "Stable" },
      { label: "Nodes Active", val: "12/12", icon: <Cpu />, color: "text-blue-500", sub: "100%" },
      { label: "System Health", val: "98%", icon: <Activity />, color: "text-emerald-500", sub: "Excellent" },
    ];
  }, [liveData]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0c0c0c] flex transition-colors duration-500">
      <aside className="w-20 md:w-64 border-r border-stone-100 dark:border-stone-900 flex flex-col items-center md:items-start p-6 fixed h-full bg-white dark:bg-[#0c0c0c] z-50">
        <div className="flex items-center gap-3 mb-12">
          <AgrixLogo className="w-10 h-10" />
          <span className="hidden md:block text-2xl font-black text-stone-900 dark:text-white tracking-tighter">Agrix</span>
        </div>
        <nav className="flex-grow space-y-4 w-full">
          {[
            { icon: <LayoutDashboard />, label: "Dashboard", active: true },
            { icon: <MapIcon />, label: "Field Maps" },
            { icon: <Bell />, label: "Alerts" },
            { icon: <Settings />, label: "Config" },
          ].map((item, i) => (
            <button key={i} className={`flex items-center gap-4 w-full p-4 rounded-2xl transition-all ${item.active ? 'bg-stone-100 dark:bg-stone-900 text-[#a3e635]' : 'text-stone-400 hover:text-stone-900 dark:hover:text-white'}`}>
              <span className="shrink-0">{item.icon}</span>
              <span className="hidden md:block font-bold text-sm tracking-widest uppercase">{item.label}</span>
            </button>
          ))}
        </nav>
        <button onClick={onBack} className="flex items-center gap-4 w-full p-4 rounded-2xl text-stone-400 hover:text-red-500 transition-all mt-auto group">
          <LogOut className="shrink-0 group-hover:-translate-x-1 transition-transform" />
          <span className="hidden md:block font-bold text-sm tracking-widest uppercase">Exit Site</span>
        </button>
      </aside>

      <main className="flex-grow ml-20 md:ml-64 p-6 md:p-12">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-stone-900 dark:text-white tracking-tight">Field Ops Center</h1>
            <p className="text-stone-500 font-medium">Taliouine Cooperative — Sector A12</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="glass-dark px-4 py-2 rounded-xl text-xs font-black text-stone-500 border border-stone-100 dark:border-stone-800">
              {currentTime}
            </div>
            <button onClick={toggleTheme} className="p-3 bg-stone-100 dark:bg-stone-900 rounded-xl text-stone-600 dark:text-stone-300">
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {latestStats.map((stat, i) => (
            <div key={i} className="bg-stone-50 dark:bg-stone-900/30 p-8 rounded-[2.5rem] border border-stone-100 dark:border-stone-800 shadow-sm hover:shadow-lg transition-shadow">
              <div className={`mb-6 p-3 rounded-2xl w-fit border ${stat.color} bg-white dark:bg-stone-950`}>
                {stat.icon}
              </div>
              <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-black text-stone-900 dark:text-white">{stat.val}</span>
                <span className="text-[10px] font-black mb-1.5 text-emerald-500">{stat.sub}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-stone-50 dark:bg-stone-900/20 rounded-[3rem] p-8 border border-stone-100 dark:border-stone-800 h-[450px] relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                 <svg width="100%" height="100%" viewBox="0 0 800 450" fill="none">
                    <path d="M0 100C100 80 200 120 300 110C400 100 500 60 600 70C700 80 800 40 800 40V450H0V100Z" fill="url(#topo)" />
                    <defs>
                      <linearGradient id="topo" x1="400" y1="0" x2="400" y2="450" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#a3e635" />
                        <stop offset="1" stopColor="#a3e635" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                 </svg>
              </div>
              <div className="relative h-[300px] w-full rounded-[2.5rem] bg-stone-100/30 dark:bg-stone-950/40 border border-stone-100 dark:border-stone-800 overflow-hidden">
                 {sensors.map((sensor) => (
                   <button key={sensor.id} onClick={() => setSelectedSensor(sensor)} className="absolute transition-transform hover:scale-125" style={{ left: `${sensor.x}%`, top: `${sensor.y}%` }}>
                     <div className={`w-4 h-4 rounded-full border-2 border-white dark:border-black shadow-lg ${sensor.status === 'healthy' ? 'bg-[#a3e635]' : sensor.status === 'warning' ? 'bg-[#fbbf24]' : 'bg-red-500'}`}></div>
                   </button>
                 ))}
                 {selectedSensor && (
                   <div className="absolute top-4 right-4 z-40 bg-white dark:bg-stone-900 p-6 rounded-[2rem] shadow-2xl border border-stone-200 dark:border-stone-800 animate-in slide-in-from-right duration-300">
                     <h4 className="font-black text-stone-900 dark:text-white mb-2">{selectedSensor.id}</h4>
                     <p className="text-xs font-bold text-stone-500 mb-4">Moisture: {selectedSensor.moisture.toFixed(1)}%</p>
                     <button onClick={() => setSelectedSensor(null)} className="text-[10px] font-black uppercase text-[#fbbf24] hover:text-[#a3e635]">Close</button>
                   </div>
                 )}
              </div>
            </div>
            <div className="bg-stone-50 dark:bg-stone-900/20 rounded-[3rem] p-8 border border-stone-100 dark:border-stone-800 h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={liveData}>
                  <defs>
                    <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a3e635" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#a3e635" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "#222" : "#eee"} />
                  <XAxis dataKey="time" hide={true} />
                  <YAxis orientation="right" domain={[0, 50]} tick={{fontSize: 10, fill: '#666'}} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="moisture" stroke="#a3e635" strokeWidth={3} fill="url(#colorMoisture)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="lg:col-span-4 space-y-8">
             <div className="bg-amber-50 dark:bg-amber-950/10 border border-amber-200 dark:border-amber-900/30 p-10 rounded-[3rem] shadow-md">
                <h4 className="font-black tracking-tight uppercase text-sm mb-4 text-amber-600 dark:text-[#fbbf24] flex items-center gap-2">
                  <AlertTriangle size={18} />
                  Action Required
                </h4>
                <p className="text-sm font-medium mb-8 text-stone-600 dark:text-stone-400">Sector B4 reporting low moisture. Automatic irrigation recommended for Saffron crop.</p>
                <button className="w-full bg-[#fbbf24] text-black py-4 rounded-2xl font-black text-sm shadow-xl hover:bg-[#a3e635] transition-colors">Approve</button>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
