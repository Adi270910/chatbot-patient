import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Calendar, FileText, TrendingUp, Clock, AlertCircle, Sparkles, Bell, ShoppingBag, ArrowRight, CreditCard, Smartphone, Building2, X, CheckCircle2, PhoneCall } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

const DASHBOARD_VITALS = [
  { day: 'Mon', val: 72 },
  { day: 'Tue', val: 75 },
  { day: 'Wed', val: 68 },
  { day: 'Thu', val: 80 },
  { day: 'Fri', val: 74 },
  { day: 'Sat', val: 71 },
  { day: 'Sun', val: 72 },
];

const PaymentModal = ({ pkg, onClose, onPaymentSuccess }) => {
  const [method, setMethod] = useState('upi');
  const [processing, setProcessing] = useState(false);

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onPaymentSuccess(pkg);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] p-16" onClick={onClose}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-white rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-indigo-600 p-24 text-white relative">
          <button onClick={onClose} className="absolute right-16 top-16 text-white/80 hover:text-white cursor-pointer bg-transparent border-none">
            <X size={20} />
          </button>
          <h3 className="m-0 text-xl font-bold">Secure Checkout</h3>
          <p className="text-white/70 text-sm mt-4">Order Summary</p>
        </div>
        
        <div className="p-24 bg-white">
          <div className="bg-slate-50 p-16 rounded-2xl mb-24 border border-slate-100">
            <p className="text-[10px] text-slate-400 font-bold uppercase mb-4">Package Selected</p>
            <div className="flex justify-between items-end">
              <h4 className="font-bold text-lg text-slate-900 m-0">{pkg.name}</h4>
              <span className="text-xl font-black text-indigo-600">{pkg.price}</span>
            </div>
          </div>

          <div className="flex flex-col gap-12 mb-32">
             <p className="text-[10px] font-bold text-slate-400 uppercase px-4 m-0">Choose Payment Method</p>
             <button 
              onClick={() => setMethod('upi')}
              className={`flex items-center gap-12 p-16 rounded-2xl border transition-all cursor-pointer bg-white ${method === 'upi' ? 'border-indigo-600 ring-4 ring-indigo-50' : 'border-slate-100 hover:border-indigo-200'}`}
             >
                <Smartphone className={method === 'upi' ? 'text-indigo-600' : 'text-slate-400'} size={20} />
                <div className="text-left">
                   <p className={`font-bold text-sm m-0 ${method === 'upi' ? 'text-indigo-600' : 'text-slate-700'}`}>UPI Payment</p>
                   <p className="text-[10px] text-slate-400 m-0">Google Pay, PhonePe, Paytm</p>
                </div>
                {method === 'upi' && <CheckCircle2 size={16} className="text-indigo-600 ml-auto" />}
             </button>

             <button 
              onClick={() => setMethod('card')}
              className={`flex items-center gap-12 p-16 rounded-2xl border transition-all cursor-pointer bg-white ${method === 'card' ? 'border-indigo-600 ring-4 ring-indigo-50' : 'border-slate-100 hover:border-indigo-200'}`}
             >
                <CreditCard className={method === 'card' ? 'text-indigo-600' : 'text-slate-400'} size={20} />
                <div className="text-left">
                   <p className={`font-bold text-sm m-0 ${method === 'card' ? 'text-indigo-600' : 'text-slate-700'}`}>Credit / Debit Card</p>
                   <p className="text-[10px] text-slate-400 m-0">Visa, Mastercard, RuPay</p>
                </div>
                {method === 'card' && <CheckCircle2 size={16} className="text-indigo-600 ml-auto" />}
             </button>
          </div>

          <button 
            disabled={processing}
            onClick={handlePay}
            className="w-full bg-indigo-600 text-white py-16 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed border-none text-lg"
          >
            {processing ? (
              <span className="flex items-center gap-8 justify-center">
                <Clock className="animate-spin" size={20} /> Processing...
              </span>
            ) : `Pay ${pkg.price}`}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, subtext, colorClass }) => (
  <div className="bg-white p-20 rounded-[24px] border border-slate-100 shadow-sm flex flex-col gap-12 group hover:shadow-md transition-shadow">
    <div className="flex items-center gap-16">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`}>
        <Icon size={20} />
      </div>
      <div className="flex-1">
        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none mb-4">{label}</p>
        <p className="text-xl font-black text-slate-900 leading-none">{value}</p>
      </div>
    </div>
    <p className="text-[11px] font-medium text-slate-500">
      {subtext}
    </p>
  </div>
);

const TRANSLATIONS = {
  English: {
    healthStatus: "Health Status",
    appointments: "Appointments",
    labReports: "Lab Reports",
    activeMeds: "Active Meds",
    trendTitle: "Weekly Heart Rate Trend",
    trendExplain: "This chart shows your heart beats per minute (BPM) over the last 7 days.",
    avgRate: "Average heart rate",
    medsTitle: "Medications",
    hotline: "24/7 Active Support Hotline",
    remindersTitle: "Care Reminders",
    packagesTitle: "NexaCare360 Plans",
    upcomingFollowup: "Upcoming Follow-up",
    viewAll: "View All",
    explorePackages: "Explore curated health packages for your longevity."
  },
  Hindi: {
    healthStatus: "स्वास्थ्य स्थिति",
    appointments: "अपॉइंटमेंट",
    labReports: "लैब रिपोर्ट्स",
    activeMeds: "सक्रिय दवाएं",
    trendTitle: "साप्ताहिक हृदय गति रुझान",
    trendExplain: "यह चार्ट पिछले 7 दिनों में आपके हृदय की धड़कन (BPM) को दर्शाता है।",
    avgRate: "औसत हृदय गति",
    medsTitle: "दवाएं",
    hotline: "24/7 सक्रिय सपोर्ट हॉटलाइन",
    remindersTitle: "देखभाल अनुस्मारक",
    packagesTitle: "नेक्साकेयर देखभाल योजनाएं",
    upcomingFollowup: "आगामी फॉलो-अप",
    viewAll: "सभी देखें",
    explorePackages: "अपनी दीर्घायु के लिए क्यूरेटेड हेल्थ पैकेज देखें।"
  }
};

const HEALTH_PACKAGES = [
  { id: 1, name: "Executive Cardiac Checkup", price: "₹2,499", icon: Activity, tag: "Popular", color: "bg-indigo-50 text-indigo-600" },
  { id: 2, name: "Advanced Lipid Panel", price: "₹1,200", icon: FileText, tag: "Essential", color: "bg-emerald-50 text-emerald-600" },
  { id: 3, name: "Full Body Longevity Scan", price: "₹8,999", icon: Sparkles, tag: "Premium", color: "bg-amber-50 text-amber-600" },
];

export default function DashboardView({ 
  isDarkMode,
  reports = [], 
  bookings = [], 
  meds = [], 
  selectedLang = 'English', 
  vaccines = [], 
  medicationReminders = [],
  onTabChange,
  onRepeatBooking,
  onPaymentSuccess,
  getAI
}) {
  const [selectedPkg, setSelectedPkg] = useState(null);
  
  const safeBookings = bookings || [];
  const safeReports = reports || [];
  const safeMeds = meds || [];
  const safeVaccines = vaccines || [];
  const safeReminders = medicationReminders || [];
  
  const nextAppointment = safeBookings && safeBookings.length > 0 ? safeBookings[0] : null;
  const t = TRANSLATIONS[selectedLang] || TRANSLATIONS.English;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="view-container"
    >
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div>
            <h1 className="text-3xl font-black m-0 flex items-center gap-8 text-slate-900 leading-tight">
              NexaCare<span className="text-indigo-600">360</span> 
              <Sparkles className="text-indigo-600" size={24} />
            </h1>
            <p className="text-sm text-slate-500 mt-4 max-w-lg font-medium">Welcome back, John. Real-time health monitoring is active.</p>
          </div>
          <div className="bg-white px-16 py-8 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-10">
            <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
              <Activity size={16} />
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase leading-tight tracking-widest mb-1">Patient ID</p>
              <p className="font-bold text-[11px] leading-tight text-slate-900">P101-JDOE</p>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedPkg && (
           <PaymentModal 
             pkg={selectedPkg} 
             onClose={() => setSelectedPkg(null)} 
             onPaymentSuccess={(pkg) => {
               onPaymentSuccess?.({ title: 'Payment Success', desc: `You have successfully purchased ${pkg.name}.` });
               onTabChange?.('billing');
             }}
           />
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
        <StatCard 
          icon={Activity} 
          label={t.healthStatus} 
          value="Stable" 
          subtext="Based on last vitals" 
          colorClass="bg-emerald-50 text-emerald-600"
        />
        <StatCard 
          icon={Calendar} 
          label={t.appointments} 
          value={safeBookings.length} 
          subtext={nextAppointment ? `Next: ${nextAppointment.date}` : 'No upcoming'} 
          colorClass="bg-indigo-50 text-indigo-600"
        />
        <StatCard 
          icon={FileText} 
          label={t.labReports} 
          value={safeReports.length} 
          subtext="2 new results" 
          colorClass="bg-amber-50 text-amber-600"
        />
        <StatCard 
          icon={Clock} 
          label={t.activeMeds} 
          value={safeMeds.length} 
          subtext={`${safeReminders.length} reminders set`} 
          colorClass="bg-rose-50 text-rose-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
        {/* Trend Section */}
        <div className="lg:col-span-2 bg-white rounded-[32px] border border-slate-100 shadow-sm p-24 overflow-hidden">
          <div className="flex items-center justify-between mb-16 px-8">
            <div className="flex items-center gap-8">
              <TrendingUp size={20} className="text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900 m-0">{t.trendTitle}</h3>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-black text-[10px]">7D</div>
            </div>
          </div>
          <p className="px-8 text-xs text-slate-400 mb-20 font-medium">{t.trendExplain}</p>
          <div className="chart-container px-8">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={DASHBOARD_VITALS}>
                 <defs>
                   <linearGradient id="dashGradient" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#818cf8" stopOpacity={0.15}/>
                     <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <Tooltip 
                   contentStyle={{ 
                      background: isDarkMode ? '#1e293b' : 'white', 
                      border: isDarkMode ? '1px solid #334155' : 'none', 
                      borderRadius: '12px', 
                      fontSize: '11px', 
                      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                      color: isDarkMode ? '#f1f5f9' : '#1e293b'
                    }}
                 />
                 <Area type="monotone" dataKey="val" stroke="#818cf8" strokeWidth={3} fillOpacity={1} fill="url(#dashGradient)" animationDuration={1500} />
               </AreaChart>
             </ResponsiveContainer>
          </div>
          <div className="px-8 mt-20 flex justify-between items-center bg-slate-50 p-12 rounded-2xl mx-8">
             <p className="text-xs text-slate-500 m-0 font-bold">{t.avgRate}: <span className="text-indigo-600">73 BPM</span></p>
             <button onClick={() => onTabChange('health')} className="text-xs font-black uppercase tracking-widest text-indigo-600 bg-transparent border-none cursor-pointer hover:underline">Full Analytics</button>
          </div>
        </div>

        {/* Reminders Section */}
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-24">
          <div className="flex justify-between items-center mb-24 px-8">
            <h3 className="text-lg font-bold flex items-center gap-8 text-slate-900 m-0">
              <Bell size={18} className="text-indigo-600" /> {t.remindersTitle}
            </h3>
            <button onClick={() => onTabChange('health')} className="text-[10px] uppercase font-black tracking-widest text-indigo-600 bg-transparent border-none cursor-pointer hover:underline">{t.viewAll}</button>
          </div>
          <div className="flex flex-col gap-12">
            {safeReminders.map(r => (
               <div key={r.id} className="flex items-center gap-12 p-16 rounded-2xl bg-indigo-50/30 border border-indigo-50 hover:bg-white hover:shadow-sm transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-600 shadow-sm">
                    <Clock size={16} />
                  </div>
                  <div className="flex-1">
                     <p className="text-xs font-bold text-slate-900 m-0">{r.medName}</p>
                     <p className="text-[10px] font-medium text-slate-400 mt-2">Time: {r.time} • Daily</p>
                  </div>
               </div>
            ))}
            <div className="flex items-center gap-12 p-16 rounded-2xl bg-slate-50/50 border border-slate-50 hover:bg-white hover:shadow-sm transition-all group">
               <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-lg shadow-indigo-100 group-hover:scale-125 transition-transform" />
               <div className="flex-1">
                  <p className="text-xs font-bold text-slate-900 m-0">{t.upcomingFollowup}</p>
                  <p className="text-[10px] font-medium text-slate-400 mt-2">Dr. Sarah Johnson • May 12</p>
               </div>
               <button 
                  onClick={() => onRepeatBooking?.({ doctor: 'Dr. Sarah Johnson' })}
                  className="bg-white text-[9px] font-black uppercase text-indigo-600 border border-indigo-50 px-8 py-4 rounded-lg shadow-sm hover:bg-indigo-50 transition-colors cursor-pointer"
               >
                  Reschedule
               </button>
            </div>
            {safeVaccines.filter(v => v.status === 'Upcoming').map(v => (
               <div key={v.id} className="flex items-center gap-12 p-16 rounded-2xl bg-slate-50/50 border border-slate-50">
                  <div className="w-2 h-2 rounded-full bg-orange-400" />
                  <div className="flex-1">
                     <p className="text-xs font-bold text-slate-900 m-0">{v.name} Vaccination</p>
                     <p className="text-[10px] font-medium text-slate-400 mt-2">{v.date} • Scheduled</p>
                  </div>
               </div>
            ))}
          </div>
        </div>

        {/* Wellness Packages */}
        <div className="lg:col-span-3 bg-white rounded-[32px] border border-slate-100 shadow-sm p-24">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-24 px-8">
              <div>
                 <h3 className="text-lg font-bold flex items-center gap-8 text-slate-900 m-0">
                   <ShoppingBag size={18} className="text-indigo-600" /> {t.packagesTitle}
                 </h3>
                 <p className="text-xs text-slate-400 mt-2 font-medium">{t.explorePackages}</p>
              </div>
              <button className="bg-indigo-600 text-white px-16 py-8 rounded-xl text-xs font-bold shadow-lg shadow-indigo-100 border-none cursor-pointer hover:bg-indigo-700 transition-colors">View All Offers</button>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-16 px-8">
              {HEALTH_PACKAGES.map(pkg => (
                 <div 
                   key={pkg.id} 
                   className="group p-20 rounded-[32px] border border-slate-100 bg-slate-50/20 hover:bg-white hover:shadow-xl hover:shadow-indigo-50/50 transition-all cursor-pointer relative overflow-hidden" 
                   onClick={() => setSelectedPkg(pkg)}
                 >
                    <div className="flex justify-between items-start mb-20 relative z-10">
                       <div className={`p-12 rounded-2xl ${pkg.color} shadow-sm group-hover:scale-110 transition-transform`}>
                          <pkg.icon size={24} />
                       </div>
                       <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-white border border-slate-100 px-8 py-4 rounded-full shadow-sm">{pkg.tag}</span>
                    </div>
                    <div className="relative z-10">
                       <h4 className="text-lg font-black text-slate-900 leading-tight mb-8 group-hover:text-indigo-600 transition-colors h-12 overflow-hidden">{pkg.name}</h4>
                       <div className="flex justify-between items-center mt-12">
                          <span className="text-xl font-black text-indigo-600 leading-none">{pkg.price}</span>
                          <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center -rotate-45 group-hover:rotate-0 transition-transform shadow-md">
                             <ArrowRight size={16} />
                          </div>
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </div>

        {/* Medication Progress */}
        <div className="lg:col-span-3 bg-white rounded-[32px] border border-slate-100 shadow-sm p-24">
          <div className="flex items-center gap-8 mb-24 px-8">
            <AlertCircle size={20} className="text-indigo-600" />
            <h3 className="text-lg font-bold text-slate-900 m-0">{t.medsTitle}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 px-8">
             {safeMeds.map(med => (
                <div key={med.id} className="p-16 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-md transition-all">
                   <div className="flex justify-between items-center mb-12">
                      <h4 className="text-sm font-bold text-slate-900 m-0">{med.name}</h4>
                      <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-8 py-2 rounded-full">{med.frequency}</span>
                   </div>
                   <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mb-8">
                      <div className="bg-indigo-600 h-full rounded-full transition-all duration-1000" style={{ width: '75%' }} />
                   </div>
                   <p className="text-[10px] font-bold text-slate-400 m-0 uppercase tracking-widest leading-none">Next dose in 4 hours</p>
                </div>
             ))}
          </div>
        </div>
      </div>

      <div className="mt-8">
         <div className="bg-slate-900 rounded-[40px] p-24 md:p-40 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600 opacity-20 blur-[100px] rounded-full -mr-200 -mt-200" />
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-32">
               <div className="bg-white/10 p-24 rounded-[32px] backdrop-blur-xl border border-white/10 shadow-lg text-white">
                  <Clock size={40} />
               </div>
               <div className="flex-1 text-center md:text-left text-white">
                  <h4 className="text-2xl font-black mb-8 leading-tight">{t.hotline}</h4>
                  <p className="text-white/60 text-sm max-w-lg mb-20 md:mb-0 leading-relaxed font-medium">Dedicated medical assistance available round the clock. Our team provides active monitoring and emergency support for all members.</p>
               </div>
               <a 
                href="tel:+919876543210"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-32 py-20 rounded-[20px] font-black text-sm uppercase tracking-[0.2em] transition-all shadow-xl shadow-indigo-900/50 no-underline inline-flex items-center gap-12 group"
               >
                 <PhoneCall size={18} className="group-hover:scale-110 transition-transform" />
                 Connect
               </a>
            </div>
         </div>
      </div>
    </motion.div>
  );
}

