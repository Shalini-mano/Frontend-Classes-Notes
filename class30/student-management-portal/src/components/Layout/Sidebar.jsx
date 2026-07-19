import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutDashboard, Users, CreditCard, FileText,
  CalendarCheck, Building2, Settings, LogOut, GraduationCap, X
} from 'lucide-react'

const ADMIN_NAV = [
  { label: 'Overview',   items: [{ to: '/', icon: LayoutDashboard, label: 'Dashboard' }] },
  { label: 'Students',   items: [{ to: '/students', icon: Users, label: 'All Students' }, { to: '/cards', icon: CreditCard, label: 'ID Cards' }] },
  { label: 'Academics',  items: [{ to: '/grades', icon: FileText, label: 'Grade Report' }, { to: '/attendance', icon: CalendarCheck, label: 'Attendance' }] },
  { label: 'Placements', items: [{ to: '/placements', icon: Building2, label: 'Companies', badge: 'NEW' }] },
  { label: 'System',     items: [{ to: '/settings', icon: Settings, label: 'Settings' }] },
]

const STUDENT_NAV = [
  { label: 'My Learning', items: [
    { to: '/', icon: LayoutDashboard, label: 'My Dashboard' },
    { to: '/grades', icon: FileText, label: 'My Grades' },
    { to: '/attendance', icon: CalendarCheck, label: 'My Attendance' },
    { to: '/cards', icon: CreditCard, label: 'My ID Card' },
  ]},
  { label: 'Placements', items: [{ to: '/placements', icon: Building2, label: 'Companies', badge: 'NEW' }] },
]

export default function Sidebar({ open, onClose }) {
  const { session, logout } = useAuth()
  const navigate = useNavigate()
  const nav = session?.role === 'student' ? STUDENT_NAV : ADMIN_NAV

  function handleLogout() { logout(); navigate('/login') }

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/40 dark:bg-black/50 z-30 lg:hidden" onClick={onClose} />}

      <aside className={`fixed top-0 left-0 h-full w-64 sidebar-gradient border-r border-slate-200 dark:border-white/[0.06] z-40 flex flex-col transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>

        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { navigate('/'); onClose?.() }}>
            <div className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center">
              <GraduationCap size={20} className="text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">GUVI HCL</div>
              <div className="text-[10px] text-slate-400 dark:text-white/40">Student Portal</div>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg text-slate-400 dark:text-white/40 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10">
            <X size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5 no-scrollbar">
          {nav.map(section => (
            <div key={section.label}>
              <div className="px-3 mb-1.5 text-[10px] font-semibold text-slate-400 dark:text-white/25 uppercase tracking-wider">{section.label}</div>
              {section.items.map(item => (
                <NavLink key={item.to} to={item.to} end={item.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-0.5
                    ${isActive
                      ? 'bg-primary-50 dark:bg-primary-600/20 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-500/20'
                      : 'text-slate-500 dark:text-white/50 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'}`
                  }
                >
                  <item.icon size={16} className="shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && <span className="text-[9px] font-bold bg-primary-600 text-white px-1.5 py-0.5 rounded-full">{item.badge}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="px-3 py-4 border-t border-slate-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-all cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-600/30 border border-primary-200 dark:border-primary-500/20 flex items-center justify-center text-xs font-bold text-primary-600 dark:text-primary-400">
              {session?.avatar || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-slate-900 dark:text-white truncate">{session?.name || 'User'}</div>
              <div className="text-[10px] text-slate-400 dark:text-white/35 capitalize">{session?.role}</div>
            </div>
            <button onClick={handleLogout} title="Sign out"
              className="p-1 rounded-lg text-slate-300 dark:text-white/25 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all">
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
