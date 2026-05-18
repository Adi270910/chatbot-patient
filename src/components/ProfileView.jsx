import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Mail, Phone, Globe, Shield, Save, Camera, History, 
  Users, FileUp, FileCheck, AlertTriangle, ChevronRight, Download, Trash2, Plus, 
  CheckCircle2, X, Info, FileText
} from 'lucide-react';

export default function ProfileView({ 
  user, 
  onUpdateProfile, 
  languages, 
  selectedLang, 
  onLanguageChange,
  visits = [],
  family = [],
  onAddFamilyMember,
  documents = [],
  consents = [],
  onSignConsent,
  alerts = [],
  onUploadDocument,
  onDeleteDocument,
  onRepeatBooking,
  addNotification
}) {
  const safeVisits = visits || [];
  const safeFamily = family || [];
  const safeDocuments = documents || [];
  const safeConsents = consents || [];
  const safeAlerts = alerts || [];
  
  const [isEditing, setIsEditing] = useState(false);
  const [activeProfileTab, setActiveProfileTab] = useState('general');
  const [showFamilyForm, setShowFamilyForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState(null);
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [viewingConsent, setViewingConsent] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const [newMember, setNewMember] = useState({
    name: '',
    relation: '',
    bloodGroup: 'B+',
    phone: ''
  });
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '+91 98765 43210',
    bloodGroup: user?.bloodGroup || 'O+',
    address: user?.address || '402, Shivam Residency, Bandra West, Mumbai',
    photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop'
  });

  const handleSave = () => {
    onUpdateProfile(formData);
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newMember.name || !newMember.relation || !newMember.phone) return;
    onAddFamilyMember({
      id: `F${Math.floor(Math.random() * 1000)}`,
      ...newMember
    });
    setNewMember({ name: '', relation: '', bloodGroup: 'B+', phone: '' });
    setShowFamilyForm(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const maxSize = 30 * 1024 * 1024;
      const allowedExtensions = ['pdf', 'png', 'jpg', 'jpeg'];
      const fileExtension = file.name.split('.').pop().toLowerCase();

      if (file.size > maxSize) {
        alert('File size exceeds the 30MB limit.');
        return;
      }

      if (!allowedExtensions.includes(fileExtension)) {
        alert('Unsupported file format.');
        return;
      }

      onUploadDocument({
        id: `D${Math.floor(Math.random() * 1000)}`,
        name: file.name,
        type: 'User Upload',
        date: new Date().toISOString().split('T')[0],
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="view-container profile-view"
    >
      <div className="profile-layout">
        <aside className="profile-sub-nav">
          <button onClick={() => setActiveProfileTab('general')} className={`p-tab-btn ${activeProfileTab === 'general' ? 'active' : ''}`}>
             <User size={18} /> General Info
          </button>
          <button onClick={() => setActiveProfileTab('alerts')} className={`p-tab-btn ${activeProfileTab === 'alerts' ? 'active' : ''}`}>
             <AlertTriangle size={18} /> Alerts & Notes
          </button>
          <button onClick={() => setActiveProfileTab('history')} className={`p-tab-btn ${activeProfileTab === 'history' ? 'active' : ''}`}>
             <History size={18} /> Visit History
          </button>
          <button onClick={() => setActiveProfileTab('family')} className={`p-tab-btn ${activeProfileTab === 'family' ? 'active' : ''}`}>
             <Users size={18} /> Family Members
          </button>
          <button onClick={() => setActiveProfileTab('documents')} className={`p-tab-btn ${activeProfileTab === 'documents' ? 'active' : ''}`}>
             <FileUp size={18} /> Documents
          </button>
          <button onClick={() => setActiveProfileTab('consents')} className={`p-tab-btn ${activeProfileTab === 'consents' ? 'active' : ''}`}>
             <FileCheck size={18} /> Consent Forms
          </button>
        </aside>

        <div className="profile-main-content">
          <AnimatePresence>
            {showSuccess && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] bg-emerald-500 text-white px-24 py-12 rounded-2xl shadow-xl flex items-center gap-12 font-bold"
              >
                <CheckCircle2 size={20} />
                Changes Accepted & Profile Updated!
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {activeProfileTab === 'general' && (
              <motion.div key="general" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                <div className="profile-main-card mb-24">
                  <div className="profile-header-bg" style={{ background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' }}>
                    <div className="profile-avatar-container">
                      <div className="profile-avatar overflow-hidden border-4 border-white shadow-lg">
                        <img src={formData.photo} alt="Profile" className="w-full h-full object-cover" />
                        <button className="avatar-edit-btn shadow-md hover:scale-110 transition-transform"><Camera size={14} /></button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="profile-content">
                    <div className="profile-title-row">
                      <div>
                        <div className="flex items-center gap-8">
                          <h2 className="profile-name">{formData.name}</h2>
                          <div className="flex items-center gap-4 bg-emerald-100 text-emerald-700 px-8 py-2 rounded-full">
                            <span className="text-[8px] font-black uppercase opacity-60">Status:</span>
                            <span className="text-[10px] font-black uppercase tracking-wider">Accepted</span>
                          </div>
                        </div>
                        <p className="profile-id">Patient ID: {user.id}</p>
                      </div>
                      <button 
                        onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                        className={`btn ${isEditing ? 'btn-primary' : 'btn-secondary'} btn-profile-edit`}
                      >
                        {isEditing ? <><Save size={18} /> Save Changes</> : 'Edit Profile'}
                      </button>
                    </div>

                    <div className="profile-details-grid">
                      <div className="detail-field">
                        <label><Mail size={14} /> Email Address</label>
                        {isEditing ? (
                          <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="profile-input" />
                        ) : <p>{formData.email}</p>}
                      </div>
                      <div className="detail-field">
                        <label><Phone size={14} /> Phone Number</label>
                        {isEditing ? (
                          <input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="profile-input" />
                        ) : <p>{formData.phone}</p>}
                      </div>
                      <div className="detail-field">
                        <label><Shield size={14} /> Blood Group</label>
                        <p className="badge-blood">{formData.bloodGroup}</p>
                      </div>
                    </div>

                    <div className="detail-field full-width mt-16">
                      <label>Residential Address</label>
                      {isEditing ? (
                        <textarea value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="profile-textarea" />
                      ) : <p>{formData.address}</p>}
                    </div>
                  </div>
                </div>

                <div className="p-grid-2">
                  <div className="card p-24">
                    <h4 className="card-title-sm mb-16">App Settings</h4>
                    <div className="detail-field">
                      <label><Globe size={14} /> Language Selection</label>
                      <select value={selectedLang} onChange={(e) => onLanguageChange(e.target.value)} className="profile-select w-full">
                        {languages.map(l => <option key={l.name} value={l.name}>{l.flag} {l.name}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="card p-24">
                    <h4 className="card-title-sm mb-16">Emergency Contact</h4>
                    <div className="emergency-contact">
                      <p className="contact-name">Aditya Shukla (Brother)</p>
                      <p className="contact-phone">+91 91234 56789</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeProfileTab === 'alerts' && (
              <motion.div key="alerts" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="alerts-list-p">
                <div className="flex justify-between items-center mb-24">
                  <h3 className="section-title">Medical Alerts & Notes</h3>
                  <button onClick={() => setShowNoteForm(true)} className="btn btn-primary btn-small shadow-md">
                    <Plus size={18} /> Request Clinical Note Addition
                  </button>
                </div>
                <div className="grid gap-16">
                  {safeAlerts.map(alert => (
                    <div key={alert.id} className={`alert-p-card ${alert.level.toLowerCase()} hover:shadow-md transition-shadow`}>
                      <div className="alert-p-header">
                        <AlertTriangle size={20} />
                        <div>
                          <span className="alert-p-type">{alert.type}</span>
                          <h4 className="alert-p-title">{alert.title}</h4>
                        </div>
                        <span className="alert-p-level-badge">{alert.level}</span>
                      </div>
                      <p className="alert-p-note">{alert.note}</p>
                    </div>
                  ))}
                  {safeAlerts.length === 0 && (
                    <div className="text-center py-40 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                      <Info className="mx-auto text-slate-300 mb-12" size={32} />
                      <p className="text-slate-500 font-medium">No active medical alerts</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeProfileTab === 'history' && (
              <motion.div key="history" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                <h3 className="section-title mb-24">Comprehensive Visit History</h3>
                <div className="history-timeline">
                  {safeVisits.map(visit => (
                    <div key={visit.id} className="history-node">
                      <div className="node-marker"><div className="marker-inner" /></div>
                      <div className="node-content card p-20 shadow-sm">
                        <div className="flex justify-between items-start mb-12">
                          <div>
                            <span className="node-date">{visit.date}</span>
                            <h4 className="node-doctor">{visit.doctor}</h4>
                            <p className="node-dept">{visit.department}</p>
                          </div>
                          <span className="pill pill-blue">{visit.status}</span>
                        </div>
                        <div className="node-clinical">
                          <p className="clinical-label">Reason: <span>{visit.reason}</span></p>
                          <p className="clinical-label">Diagnosis: <span className="font-bold text-indigo-600">{visit.diagnosis}</span></p>
                        </div>
                        <div className="flex justify-between items-center mt-12 gap-12">
                          <button onClick={() => setSelectedVisit(visit)} className="link-btn flex items-center gap-1 hover:text-indigo-600 transition-colors">
                            View Details <ChevronRight size={14} />
                          </button>
                          <button onClick={() => onRepeatBooking(visit)} className="btn btn-dashed btn-small py-6">
                            Repeat Booking
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeProfileTab === 'family' && (
              <motion.div key="family" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                <div className="flex justify-between items-center mb-24">
                  <h3 className="section-title">Linked Family Members</h3>
                  <button onClick={() => setShowFamilyForm(!showFamilyForm)} className="btn btn-primary btn-small">
                    {showFamilyForm ? 'Cancel' : <><Plus size={16} /> Link Member</>}
                  </button>
                </div>
                <AnimatePresence>
                  {showFamilyForm && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden mb-24">
                      <form onSubmit={handleAddMember} className="card p-24 bg-indigo-50/30 border-dashed">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                          <div className="form-group"><label className="label-tiny">Full Name</label><input type="text" required className="form-input" value={newMember.name} onChange={e => setNewMember({...newMember, name: e.target.value})} /></div>
                          <div className="form-group"><label className="label-tiny">Relationship</label><input type="text" required className="form-input" value={newMember.relation} onChange={e => setNewMember({...newMember, relation: e.target.value})} /></div>
                          <div className="form-group"><label className="label-tiny">Blood Group</label><select className="form-select" value={newMember.bloodGroup} onChange={e => setNewMember({...newMember, bloodGroup: e.target.value})}>{['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}</select></div>
                          <div className="form-group"><label className="label-tiny">Phone Number</label><input type="text" required className="form-input" value={newMember.phone} onChange={e => setNewMember({...newMember, phone: e.target.value})} /></div>
                        </div>
                        <button type="submit" className="btn btn-primary mt-16">Confirm & Link Member</button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="p-grid-2">
                  {safeFamily.map(member => (
                    <div key={member.id} className="family-card">
                      <div className="avatar-f-circle bg-indigo-50"><User className="text-indigo-600" size={24} /></div>
                      <div className="family-f-info">
                        <h4 className="f-name">{member.name}</h4>
                        <p className="f-relation">{member.relation} • Blood: {member.bloodGroup}</p>
                        <p className="f-phone">{member.phone}</p>
                      </div>
                      <button className="icon-btn-ghost"><ChevronRight size={18} /></button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeProfileTab === 'documents' && (
              <motion.div key="documents" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                <div className="flex justify-between items-center mb-24">
                  <h3 className="section-title">Health Repository</h3>
                  <div className="relative">
                    <input type="file" id="doc-upload" className="hidden" onChange={handleFileChange} />
                    <label htmlFor="doc-upload" className="btn btn-primary btn-small cursor-pointer shadow-md">
                      <FileUp size={16} /> Upload New
                    </label>
                  </div>
                </div>
                <div className="doc-list-p">
                  {safeDocuments.map(doc => (
                    <div key={doc.id} className="doc-p-item hover:bg-indigo-50/30 transition-colors">
                      <div className="doc-p-icon bg-indigo-50 p-12 rounded-xl"><FileUp size={20} className="text-indigo-600" /></div>
                      <div className="doc-p-details">
                        <p className="doc-p-name">{doc.name}</p>
                        <p className="doc-p-meta">{doc.type} • {doc.date} • {doc.size}</p>
                      </div>
                      <div className="doc-p-actions">
                        <button onClick={() => { addNotification('Download Started', `Downloading ${doc.name}...`, <Download size={20} className="color-white" />); }} className="icon-btn-ghost p-8 hover:text-indigo-600 transition-all"><Download size={18} /></button>
                        <button onClick={() => setConfirmDelete(doc.id)} className="icon-btn-ghost p-8 text-danger hover:bg-rose-50 transition-all"><Trash2 size={18} /></button>
                      </div>
                    </div>
                  ))}
                  {safeDocuments.length === 0 && (
                    <div className="text-center py-40 bg-slate-50 rounded-[32px] border border-dashed border-slate-200">
                      <FileText className="mx-auto text-slate-300 mb-12" size={32} />
                      <p className="text-slate-500 font-medium">No documents found</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeProfileTab === 'consents' && (
              <motion.div key="consents" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                <h3 className="section-title mb-24">Consent & Legal Forms</h3>
                <div className="grid gap-12">
                  {safeConsents.map(form => (
                    <div key={form.id} className="consent-p-row hover:border-indigo-200 transition-all shadow-sm">
                      <div className={`consent-p-status ${form.signed ? 'signed' : 'pending shadow-sm shadow-rose-100'}`}>
                        {form.signed ? <CheckCircle2 size={18} /> : <FileCheck size={18} />}
                      </div>
                      <div className="consent-p-info" style={{ flex: 1 }}>
                        <h4 className="consent-p-name">{form.name}</h4>
                        <p className="consent-p-date">Effective: {form.date}</p>
                      </div>
                      {form.signed ? (
                        <button onClick={() => setViewingConsent(form)} className="text-btn font-bold text-indigo-600 hover:underline">View Signed</button>
                      ) : (
                        <button onClick={() => onSignConsent(form.id)} className="btn btn-primary btn-small shadow-md">Sign Now</button>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Global Modals */}
        <AnimatePresence>
          {showNoteForm && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[300] flex items-center justify-center p-16" onClick={() => setShowNoteForm(false)}>
              <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} onClick={e => e.stopPropagation()} className="bg-white rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl">
                <div className="bg-indigo-600 p-24 text-white relative">
                  <button onClick={() => setShowNoteForm(false)} className="absolute right-16 top-16 text-white/80 hover:text-white bg-transparent border-none cursor-pointer"><X size={20} /></button>
                  <h3 className="m-0 text-xl font-bold">Request Clinical Note</h3>
                </div>
                <div className="p-24 bg-white">
                  <div className="space-y-16">
                    <div className="form-group"><label className="text-sm font-bold text-slate-700 block mb-6">Subject</label><input type="text" className="w-full p-12 rounded-xl border border-slate-200" /></div>
                    <div className="form-group"><label className="text-sm font-bold text-slate-700 block mb-6">Details</label><textarea className="w-full p-12 rounded-xl border border-slate-200 h-24" /></div>
                  </div>
                  <button onClick={() => { setShowNoteForm(false); setShowSuccess(true); setTimeout(() => setShowSuccess(false), 2000); }} className="w-full bg-indigo-600 text-white py-16 rounded-2xl font-bold mt-24">Submit Request</button>
                </div>
              </motion.div>
            </div>
          )}

          {selectedVisit && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[300] flex items-center justify-center p-16" onClick={() => setSelectedVisit(null)}>
              <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} onClick={e => e.stopPropagation()} className="bg-white rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl">
                <div className="bg-indigo-600 p-24 text-white relative">
                  <button onClick={() => setSelectedVisit(null)} className="absolute right-16 top-16 text-white/80 hover:text-white bg-transparent border-none cursor-pointer"><X size={20} /></button>
                  <h3 className="m-0 text-xl font-bold">Visit Details</h3>
                  <p className="text-white/70 text-sm mt-4">{selectedVisit.date}</p>
                </div>
                <div className="p-32 bg-white">
                  <h4 className="text-xl font-black text-slate-900 mb-8">{selectedVisit.doctor}</h4>
                  <p className="text-sm text-slate-500 mb-24">{selectedVisit.department} • {selectedVisit.status}</p>
                  <div className="p-16 bg-slate-50 rounded-2xl border border-slate-200 text-sm text-slate-700 leading-relaxed mb-24">Diagnosis: {selectedVisit.diagnosis}</div>
                  <button onClick={() => setSelectedVisit(null)} className="w-full bg-slate-900 text-white py-16 rounded-2xl font-bold">Close</button>
                </div>
              </motion.div>
            </div>
          )}

          {viewingConsent && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[300] flex items-center justify-center p-16" onClick={() => setViewingConsent(null)}>
              <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} onClick={e => e.stopPropagation()} className="bg-white rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl">
                <div className="bg-slate-900 p-24 text-white relative">
                  <button onClick={() => setViewingConsent(null)} className="absolute right-16 top-16 text-white/80 hover:text-white bg-transparent border-none cursor-pointer"><X size={20} /></button>
                  <h3 className="m-0 text-xl font-bold">Executed Document</h3>
                  <p className="text-white/50 text-sm mt-4">Signed on {viewingConsent.date}</p>
                </div>
                <div className="p-32 bg-white">
                  <div className="p-24 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[24px] text-center mb-24">
                    <FileCheck size={48} className="text-indigo-600 mx-auto mb-16" />
                    <h4 className="text-lg font-black text-slate-900">{viewingConsent.name}</h4>
                  </div>
                  <div className="flex gap-12">
                    <button className="flex-1 bg-indigo-600 text-white py-16 rounded-2xl font-bold flex items-center justify-center gap-8">
                      <Download size={18} /> Download Copy
                    </button>
                    <button onClick={() => setViewingConsent(null)} className="px-24 bg-slate-100 text-slate-700 py-16 rounded-2xl font-bold">Close</button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {confirmDelete && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[300] flex items-center justify-center p-16" onClick={() => setConfirmDelete(null)}>
              <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} onClick={e => e.stopPropagation()} className="bg-white rounded-[32px] w-full max-w-sm overflow-hidden shadow-2xl">
                <div className="p-32 text-center">
                  <div className="w-64 h-64 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-20">
                    <Trash2 size={32} />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-8">Delete Document?</h3>
                  <p className="text-sm text-slate-500 mb-24">This action cannot be undone. Are you sure you want to proceed?</p>
                  <div className="flex gap-12">
                    <button onClick={() => setConfirmDelete(null)} className="flex-1 px-24 bg-slate-100 text-slate-700 py-16 rounded-2xl font-bold hover:bg-slate-200 transition-colors border-none cursor-pointer">Cancel</button>
                    <button onClick={() => { onDeleteDocument(confirmDelete); setConfirmDelete(null); setShowSuccess(true); setTimeout(() => setShowSuccess(false), 2000); }} className="flex-1 bg-rose-600 text-white py-16 rounded-2xl font-bold hover:bg-rose-700 transition-colors border-none cursor-pointer">Yes, Delete</button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}