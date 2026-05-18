import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {  
  Bell, 
  Shield, 
  Sun, 
  Smartphone, 
  Lock, 
  Eye, 
  BellRing,
  X,
  ShieldCheck,
  Globe,
  LogOut,
  ChevronRight,
  AlertCircle,
  FileText
} from 'lucide-react';

const SETTINGS_TRANSLATIONS = {
  English: {
    title: "Settings & Preferences",
    subtitle: "Manage your account security, notification triggers, and app behavior.",
    appearance: "Appearance",
    appearanceDesc: "Customize how the application looks to you.",
    darkMode: "Dark Mode",
    darkModeSub: "Optimize the display for low light environments.",
    language: "Interface Language",
    languageSub: "Choose your preferred system language.",
    notifications: "Notifications",
    notificationsDesc: "Keep track of appointments and lab results.",
    push: "Push Notifications",
    pushSub: "Alerts for upcoming visits and reports.",
    email: "Email Summaries",
    emailSub: "Periodic health summaries delivered to inbox.",
    security: "Security & Privacy",
    securityDesc: "Manage authentication and data visibility.",
    changePass: "Change Password",
    activeDev: "Active Devices",
    privacy: "Privacy Policy",
    emergencyLogs: "Emergency Logs",
    privacyData: "Privacy & Data",
    privacyDataDesc: "Control how your health data is used and stored.",
    biometric: "Biometric Lock",
    biometricSub: "Use FaceID/Fingerprint for extra security.",
    dataSharing: "Data Sharing",
    dataSharingSub: "Share anonymous data for medical research.",
    twoFactor: "2FA Authentication",
    twoFactorSub: "Extra layer of security for your account."
  },
  Hindi: {
    title: "सेटिंग्स और प्राथमिकताएं",
    subtitle: "अपने खाते की सुरक्षा, अधिसूचना ट्रिगर और ऐप व्यवहार को प्रबंधित करें।",
    appearance: "दिखावट",
    appearanceDesc: "एप्लिकेशन आपके लिए कैसा दिखता है इसे अनुकूलित करें।",
    darkMode: "डार्क मोड",
    darkModeSub: "कम रोशनी वाले वातावरण के लिए डिस्प्ले को अनुकूलित करें।",
    language: "इंटरफ़ेस भाषा",
    languageSub: "अपनी पसंदीदा सिस्टम भाषा चुनें।",
    notifications: "अधिसूचना",
    notificationsDesc: "अपॉइंटमेंट और लैब परिणामों पर नज़र रखें।",
    push: "पुश नोटिफिकेशन",
    pushSub: "आगामी विज़िट और रिपोर्ट के लिए अलर्ट।",
    email: "ईमेल सारांश",
    emailSub: "इनबॉक्स में वितरित समय-समय पर स्वास्थ्य सारांश।",
    security: "सुरक्षा और गोपनीयता",
    securityDesc: "प्रमाणीकरण और डेटा दृश्यता प्रबंधित करें।",
    changePass: "पासवर्ड बदलें",
    activeDev: "सक्रिय डिवाइस",
    privacy: "गोपनीयता नीति",
    emergencyLogs: "आपातकालीन लॉग",
    privacyData: "गोपनीयता और डेटा",
    privacyDataDesc: "आपका स्वास्थ्य डेटा कैसे उपयोग और संग्रहीत किया जाता है, इसे नियंत्रित करें।",
    biometric: "बायोमेट्रिक लॉक",
    biometricSub: "अतिरिक्त सुरक्षा के लिए FaceID/फ़िंगरप्रिंट का उपयोग करें।",
    dataSharing: "डेटा साझाकरण",
    dataSharingSub: "चिकित्सा अनुसंधान के लिए गुमनाम डेटा साझा करें।",
    twoFactor: "2FA प्रमाणीकरण",
    twoFactorSub: "आपके खाते के लिए सुरक्षा की अतिरिक्त परत।"
  },
  Marathi: {
    title: "सेटिंग्ज आणि प्राधान्ये",
    subtitle: "तुमच्या खात्याची सुरक्षा, अधिसूचना ट्रिगर आणि अ‍ॅप वर्तन व्यवस्थापित करा.",
    appearance: "दिसणे",
    appearanceDesc: "अ‍ॅप्लिकेशन तुमच्यासाठी कसे दिसते ते सानुकूलित करा.",
    darkMode: "डार्क मोड",
    darkModeSub: "कमी उजेडात पाहण्यासाठी डिस्प्ले अनुकूल करा.",
    language: "इंटरफेस भाषा",
    languageSub: "तुमची आवडती सिस्टम भाषा निवडा.",
    notifications: "अधिसूचना",
    notificationsDesc: "अपॉइंटमेंट आणि लॅब रिझल्ट्सचा मागोवा ठेवा.",
    push: "पुश अधिसूचना",
    pushSub: "येणाऱ्या व्हिजिट आणि रिपोर्टसाठी अलर्ट.",
    email: "ईमेल सारांश",
    emailSub: "इनबॉक्समध्ये वितरित केलेले नियतकालिक आरोग्य सारांश.",
    security: "सुरक्षा आणि गोपनीयता",
    securityDesc: "प्रमाणीकरण आणि डेटा दृश्यमानता व्यवस्थापित करा.",
    changePass: "पासवर्ड बदला",
    activeDev: "सक्रिय उपकरणे",
    privacy: "गोपनीयता धोरण",
    emergencyLogs: "आत्त्काळ लॉग",
    privacyData: "गोपनीयता आणि डेटा",
    privacyDataDesc: "तुमचा आरोग्य डेटा कसा वापरला आणि साठवला जातो हे नियंत्रित करा.",
    biometric: "बायोमेट्रिक लॉक",
    biometricSub: "अतिरिक्त सुरक्षेसाठी FaceID/फिंगरप्रिंट वापरा.",
    dataSharing: "डेटा शेअरिंग",
    dataSharingSub: "वैद्यकीय संशोधनासाठी अनामित डेटा शेअर करा.",
    twoFactor: "2FA प्रमाणीकरण",
    twoFactorSub: "तुमच्या खात्यासाठी सुरक्षेचा अतिरिक्त स्तर."
  }
};

const MOCK_DEVICES = [
  { id: 1, name: "iPhone 15 Pro", location: "Mumbai, India", lastActive: "Active Now", type: "Mobile" },
  { id: 2, name: "MacBook Pro M3", location: "Bandra, Mumbai", lastActive: "2 hours ago", type: "Desktop" },
  { id: 3, name: "iPad Air", location: "Pune, India", lastActive: "2 days ago", type: "Tablet" },
];

const MOCK_EMERGENCY_LOGS = [
  { id: 1, type: "Panic Trigger", date: "2026-05-15 14:20", status: "Resolved", contact: "Dr. Sarah" },
  { id: 2, type: "Fall Detection", date: "2026-04-22 09:15", status: "Notified", contact: "Jane Doe" },
  { id: 3, type: "SOS Broadcast", date: "2026-03-10 21:45", status: "Cancelled", contact: "None" },
];

export default function SettingsView({ 
  isDarkMode, 
  selectedLang = 'English', 
  languages, 
  onLanguageChange,
  toggleTheme,
  settings,
  onUpdateSettings
}) {
  const t = SETTINGS_TRANSLATIONS[selectedLang] || SETTINGS_TRANSLATIONS.English;
  const [activeModal, setActiveModal] = useState(null); // 'password' | 'devices' | 'privacy' | 'emergency'

  const closeModal = () => setActiveModal(null);

  const ModalLayer = ({ title, children, icon: Icon }) => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[500] flex items-center justify-center p-16 overflow-y-auto" onClick={closeModal}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        onClick={e => e.stopPropagation()}
        className="bg-white rounded-[40px] w-full max-w-lg shadow-2xl overflow-hidden"
      >
        <div className="p-24 border-b border-light flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-12">
            <div className="w-48 h-48 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Icon size={24} />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 m-0">{title}</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-4">Security Protocol Active</p>
            </div>
          </div>
          <button onClick={closeModal} className="p-12 rounded-2xl hover:bg-slate-100 text-slate-400 transition-all cursor-pointer border-none bg-transparent">
            <X size={20} />
          </button>
        </div>
        <div className="p-32">
          {children}
        </div>
      </motion.div>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="view-container settings-view"
    >
      <div className="view-header">
        <h2 className="view-title">{t.title}</h2>
        <p className="view-subtitle">{t.subtitle}</p>
      </div>

      <div className="settings-grid">
        {/* Appearance */}
        <div className="settings-card card">
          <div className="settings-header">
            <div className="settings-icon-bg bg-indigo-100">
              <Sun size={20} className="color-primary" />
            </div>
            <div>
              <h3 className="settings-title">{t.appearance}</h3>
              <p className="settings-desc">{t.appearanceDesc}</p>
            </div>
          </div>
          <div className="settings-options">
            <div className="option-item">
              <div className="option-info">
                <span className="option-label">{t.darkMode}</span>
                <span className="option-sub">{t.darkModeSub}</span>
              </div>
              <button 
                onClick={toggleTheme}
                className={`theme-switch ${isDarkMode ? 'active' : ''}`}
              >
                <div className="switch-knob" />
              </button>
            </div>
            <div className="option-item">
              <div className="option-info">
                 <span className="option-label">{t.language}</span>
                 <span className="option-sub">{t.languageSub}</span>
              </div>
              <select 
                value={selectedLang}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="settings-select"
              >
                {languages.map(lang => (
                  <option key={lang.name} value={lang.name}>{lang.flag} {lang.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="settings-card card">
          <div className="settings-header">
            <div className="settings-icon-bg bg-amber-100">
              <Bell size={20} className="text-amber-600" />
            </div>
            <div>
              <h3 className="settings-title">{t.notifications}</h3>
              <p className="settings-desc">{t.notificationsDesc}</p>
            </div>
          </div>
          <div className="settings-options">
            <div className="option-item">
              <div className="option-info">
                <span className="option-label">{t.push}</span>
                <span className="option-sub">{t.pushSub}</span>
              </div>
              <button 
                onClick={() => onUpdateSettings({ notifications: !settings.notifications })}
                className={`theme-switch ${settings.notifications ? 'active' : ''}`}
              >
                <div className="switch-knob" />
              </button>
            </div>
            <div className="option-item">
              <div className="option-info">
                <span className="option-label">{t.email}</span>
                <span className="option-sub">{t.emailSub}</span>
              </div>
              <button 
                onClick={() => onUpdateSettings({ emailSummary: !settings.emailSummary })}
                className={`theme-switch ${settings.emailSummary ? 'active' : ''}`}
              >
                <div className="switch-knob" />
              </button>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="settings-card card full-width-sm">
          <div className="settings-header">
            <div className="settings-icon-bg bg-emerald-100">
              <Shield size={20} className="text-emerald-600" />
            </div>
            <div>
              <h3 className="settings-title">{t.security}</h3>
              <p className="settings-desc">{t.securityDesc}</p>
            </div>
          </div>
          <div className="settings-links-grid">
            <button className="settings-link-card" onClick={() => setActiveModal('password')}>
              <Lock size={24} />
              <span>{t.changePass}</span>
            </button>
            <button className="settings-link-card" onClick={() => setActiveModal('devices')}>
              <Smartphone size={24} />
              <span>{t.activeDev}</span>
            </button>
            <button className="settings-link-card" onClick={() => setActiveModal('privacy')}>
              <Eye size={24} />
              <span>{t.privacy}</span>
            </button>
            <button className="settings-link-card" onClick={() => setActiveModal('emergency')}>
              <BellRing size={24} />
              <span>{t.emergencyLogs}</span>
            </button>
          </div>
        </div>

        {/* Privacy & Data */}
        <div className="settings-card card">
          <div className="settings-header">
            <div className="settings-icon-bg bg-rose-100">
              <Eye size={20} className="text-rose-600" />
            </div>
            <div>
              <h3 className="settings-title">{t.privacyData}</h3>
              <p className="settings-desc">{t.privacyDataDesc}</p>
            </div>
          </div>
          <div className="settings-options">
            <div className="option-item">
              <div className="option-info">
                <span className="option-label">{t.biometric}</span>
                <span className="option-sub">{t.biometricSub}</span>
              </div>
              <button 
                onClick={() => onUpdateSettings({ biometric: !settings.biometric })}
                className={`theme-switch ${settings.biometric ? 'active' : ''}`}
              >
                <div className="switch-knob" />
              </button>
            </div>
            <div className="option-item">
              <div className="option-info">
                <span className="option-label">{t.dataSharing}</span>
                <span className="option-sub">{t.dataSharingSub}</span>
              </div>
              <button 
                onClick={() => onUpdateSettings({ dataSharing: !settings.dataSharing })}
                className={`theme-switch ${settings.dataSharing ? 'active' : ''}`}
              >
                <div className="switch-knob" />
              </button>
            </div>
            <div className="option-item">
              <div className="option-info">
                <span className="option-label">{t.twoFactor}</span>
                <span className="option-sub">{t.twoFactorSub}</span>
              </div>
              <button 
                onClick={() => onUpdateSettings({ twoFactor: !settings.twoFactor })}
                className={`theme-switch ${settings.twoFactor ? 'active' : ''}`}
              >
                <div className="switch-knob" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeModal === 'password' && (
          <ModalLayer title={t.changePass} icon={Lock}>
            <div className="flex flex-col gap-20">
              <div className="p-16 bg-blue-50 text-blue-600 rounded-2xl flex items-start gap-12">
                <ShieldCheck size={20} className="shrink-0 mt-2" />
                <p className="text-xs font-bold leading-relaxed m-0">Passwords must be at least 12 characters and include a mixture of letters, numbers, and symbols.</p>
              </div>
              <div className="space-y-16">
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-8 block px-4">Current Password</label>
                  <input type="password" placeholder="••••••••••••" className="w-full px-20 py-16 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:border-indigo-600 focus:shadow-lg focus:shadow-indigo-50 outline-none transition-all font-mono" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-8 block px-4">New Password</label>
                  <input type="password" placeholder="••••••••••••" className="w-full px-20 py-16 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:border-indigo-600 focus:shadow-lg focus:shadow-indigo-50 outline-none transition-all font-mono" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-8 block px-4">Confirm New Password</label>
                  <input type="password" placeholder="••••••••••••" className="w-full px-20 py-16 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:border-indigo-600 focus:shadow-lg focus:shadow-indigo-50 outline-none transition-all font-mono" />
                </div>
              </div>
              <button onClick={closeModal} className="w-full bg-indigo-600 text-white py-18 rounded-2xl font-black text-sm hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 cursor-pointer border-none mt-12">Update Password</button>
            </div>
          </ModalLayer>
        )}

        {activeModal === 'devices' && (
          <ModalLayer title={t.activeDev} icon={Smartphone}>
             <div className="flex flex-col gap-12">
               {MOCK_DEVICES.map(device => (
                 <div key={device.id} className="p-20 rounded-2xl bg-white border border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-50 transition-all group flex items-center justify-between">
                    <div className="flex items-center gap-16">
                      <div className="w-40 h-40 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center">
                        {device.type === 'Mobile' ? <Smartphone size={20} /> : <Globe size={20} />}
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900 m-0">{device.name}</p>
                        <p className="text-[10px] font-semibold text-slate-400 mt-2">{device.location} • {device.lastActive}</p>
                      </div>
                    </div>
                    <button className="p-10 rounded-xl bg-rose-50 text-rose-500 hover:bg-rose-600 hover:text-white transition-all cursor-pointer border-none">
                      <LogOut size={16} />
                    </button>
                 </div>
               ))}
               <p className="text-center text-[10px] font-black text-slate-300 uppercase tracking-widest py-12">Session records are end-to-end encrypted</p>
             </div>
          </ModalLayer>
        )}

        {activeModal === 'privacy' && (
          <ModalLayer title={t.privacy} icon={Eye}>
             <div className="flex flex-col gap-24 max-h-[400px] overflow-y-auto pr-8 custom-scrollbar">
               <div className="space-y-12">
                  <h4 className="text-sm font-black text-slate-900 m-0 flex items-center gap-8">
                    <ShieldCheck size={16} className="text-indigo-600" /> 1. Data Encryption
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">All health records and personal identifiers are encrypted at rest using AES-256 standards. Nexacare360 never shares your identifiable data with third parties without explicit multi-factor consent.</p>
               </div>
               <div className="space-y-12">
                  <h4 className="text-sm font-black text-slate-900 m-0 flex items-center gap-8">
                    <AlertCircle size={16} className="text-indigo-600" /> 2. AI Processing
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">Our clinical AI models use localized, anonymized datasets to improve diagnostic accuracy. Your private conversations with Nexacare AI are processed on secure, HIPAA-compliant nodes.</p>
               </div>
               <div className="space-y-12">
                  <h4 className="text-sm font-black text-slate-900 m-0 flex items-center gap-8">
                    <FileText size={16} className="text-indigo-600" /> 3. Right to be Forgotten
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">You have the legal right to request complete deletion of your account and associated health records at any time. This process is irreversible and takes 30 days to complete.</p>
               </div>
             </div>
             <button onClick={closeModal} className="w-full mt-32 py-16 bg-slate-900 text-white rounded-2xl font-black text-xs hover:bg-slate-800 transition-all cursor-pointer border-none">I Understand & Accept</button>
          </ModalLayer>
        )}

        {activeModal === 'emergency' && (
          <ModalLayer title={t.emergencyLogs} icon={BellRing}>
             <div className="flex flex-col gap-12">
                {MOCK_EMERGENCY_LOGS.map(log => (
                  <div key={log.id} className="p-20 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-8">
                        <span className="text-sm font-black text-slate-900">{log.type}</span>
                        <span className={`text-[8px] font-black uppercase tracking-widest px-8 py-2 rounded-full ${log.status === 'Resolved' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                          {log.status}
                        </span>
                      </div>
                      <p className="text-[10px] font-semibold text-slate-400 mt-4">{log.date} • {log.contact}</p>
                    </div>
                    <ChevronRight size={16} className="text-slate-300" />
                  </div>
                ))}
                <div className="mt-16 p-16 bg-indigo-600 rounded-3xl text-white text-center">
                  <p className="text-xs font-black m-0 tracking-tight">Need immediate assistance?</p>
                  <p className="text-[10px] font-medium opacity-80 mt-4">Broadcast SOS to all emergency contacts</p>
                  <button className="w-full mt-12 bg-white/20 hover:bg-white/30 text-white border-none py-10 rounded-xl font-black text-[10px] uppercase transition-all cursor-pointer">Activate Broadcast</button>
                </div>
             </div>
          </ModalLayer>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

