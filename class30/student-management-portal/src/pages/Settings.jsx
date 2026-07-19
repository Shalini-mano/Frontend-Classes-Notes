import React, { useState } from 'react'
import { useToast } from '../components/ui/Toast'
import { useStudents } from '../context/StudentContext'
import { useTheme } from '../context/ThemeContext'
import { Download, Sun, Moon } from 'lucide-react'

function Toggle({ checked, onChange }) {
  return (
    <button onClick={() => onChange(!checked)} className={`relative w-10 h-5 rounded-full transition-all shrink-0 ${checked ? 'bg-primary-600' : 'bg-slate-200 dark:bg-white/10'}`}>
      <div className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform ${checked ? 'translate-x-5' : ''}`} />
    </button>
  )
}

function exportCSV(students) {
  const headers = ['ID','First Name','Last Name','Email','Class','Subject','Marks','Grade','Status','Joined']
  const rows = students.map(s => [s.id, s.fName, s.lName, s.email, s.class, s.subject, s.marks, s.grade, s.status, s.joined])
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a'); a.href = url; a.download = 'all_students.csv'; a.click()
  URL.revokeObjectURL(url)
}

export default function Settings() {
  const toast = useToast()
  const { students } = useStudents()
  const { theme, toggle } = useTheme()
  const [portalName, setPortalName] = useState('GUVI HCL Student Portal')
  const [adminName, setAdminName]   = useState('Administrator')
  const [perPage, setPerPage]       = useState('8')
  const [notifs, setNotifs] = useState({ enroll: true, lowAtt: true, grades: false, monthly: true })

  const inputCls = "w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-primary-400 dark:focus:border-primary-500/50 transition-all"
  const selectCls = "w-full bg-white dark:bg-[#1e1e35] border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none"

  return (
    <div className="max-w-4xl space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        {/* Profile */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">👤 Admin Profile</h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-600/20 border border-primary-200 dark:border-primary-500/20 flex items-center justify-center text-lg font-bold text-primary-600 dark:text-primary-400">AD</div>
              <button className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-primary-600 flex items-center justify-center text-[10px] text-white" onClick={() => toast('Avatar upload coming soon!', 'info')}>📷</button>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Admin User</p>
              <p className="text-xs text-slate-500 dark:text-white/40">Super Administrator</p>
              <p className="text-xs text-slate-400 dark:text-white/30 mt-0.5">admin@guvihcl.com</p>
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">🎨 Appearance</h3>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm text-slate-700 dark:text-white/70 font-medium">Theme</p>
              <p className="text-xs text-slate-400 dark:text-white/40 mt-0.5">Currently: {theme === 'dark' ? 'Dark mode' : 'Light mode'}</p>
            </div>
            <button onClick={toggle}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all border ${theme === 'dark' ? 'bg-slate-900 text-white border-slate-700 hover:bg-slate-800' : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'}`}>
              {theme === 'dark' ? <><Moon size={14} /> Dark</> : <><Sun size={14} /> Light</>}
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button onClick={() => { if (theme !== 'light') toggle() }}
              className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${theme === 'light' ? 'border-primary-500 bg-primary-50' : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'}`}>
              <Sun size={16} className={theme === 'light' ? 'text-primary-600' : 'text-slate-400 dark:text-white/40'} />
              <span className={`text-xs font-medium ${theme === 'light' ? 'text-primary-700' : 'text-slate-500 dark:text-white/50'}`}>Light</span>
            </button>
            <button onClick={() => { if (theme !== 'dark') toggle() }}
              className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${theme === 'dark' ? 'border-primary-500 bg-primary-600/10' : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'}`}>
              <Moon size={16} className={theme === 'dark' ? 'text-primary-400' : 'text-slate-400 dark:text-white/40'} />
              <span className={`text-xs font-medium ${theme === 'dark' ? 'text-primary-400' : 'text-slate-500 dark:text-white/50'}`}>Dark</span>
            </button>
          </div>
        </div>

        {/* Portal Prefs */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">🏫 Portal Preferences</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-slate-500 dark:text-white/50 mb-1.5">Portal Name</label>
              <input value={portalName} onChange={e => setPortalName(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs text-slate-500 dark:text-white/50 mb-1.5">Admin Name</label>
              <input value={adminName} onChange={e => setAdminName(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs text-slate-500 dark:text-white/50 mb-1.5">Students per page</label>
              <select value={perPage} onChange={e => setPerPage(e.target.value)} className={selectCls}>
                {['5','8','10','20'].map(v => <option key={v}>{v}</option>)}
              </select>
            </div>
            <button onClick={() => toast('Settings saved successfully!')} className="w-full bg-primary-600 hover:bg-primary-500 text-white text-sm font-semibold py-2 rounded-xl transition-all mt-1">
              💾 Save Preferences
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="glass-card p-6">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">🔔 Notification Settings</h3>
          <div className="space-y-3">
            {[
              { key: 'enroll',  label: 'New Student Enrollment' },
              { key: 'lowAtt',  label: 'Low Attendance Alerts' },
              { key: 'grades',  label: 'Grade Report Updates' },
              { key: 'monthly', label: 'Monthly Summary Email' },
            ].map(n => (
              <div key={n.key} className="flex items-center justify-between py-1">
                <span className="text-sm text-slate-600 dark:text-white/60">{n.label}</span>
                <Toggle checked={notifs[n.key]} onChange={() => setNotifs(p => ({ ...p, [n.key]: !p[n.key] }))} />
              </div>
            ))}
          </div>
          <button onClick={() => toast('Notification settings saved!', 'success')}
            className="w-full mt-4 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white text-sm py-2 rounded-xl transition-all">
            Save Preferences
          </button>
        </div>

        {/* Data Management */}
        <div className="glass-card p-6 sm:col-span-2">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">🗂️ Data Management</h3>
          <p className="text-xs text-slate-400 dark:text-white/40 mb-4">Export or manage your portal data. Some actions cannot be undone.</p>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => exportCSV(students)}
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/5 hover:bg-emerald-100 dark:hover:bg-emerald-500/10 rounded-xl transition-all">
              <Download size={14} /> Export All Students (CSV)
            </button>
            <button onClick={() => toast('PDF export coming soon!', 'info')}
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 bg-blue-50 dark:bg-blue-500/5 hover:bg-blue-100 dark:hover:bg-blue-500/10 rounded-xl transition-all">
              📄 Export Full Report (PDF)
            </button>
            <button onClick={() => toast('Sample data restored!', 'success')}
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 border border-red-200 dark:border-red-500/20 bg-red-50 dark:bg-red-500/5 hover:bg-red-100 dark:hover:bg-red-500/10 rounded-xl transition-all">
              🔄 Reset to Sample Data
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
