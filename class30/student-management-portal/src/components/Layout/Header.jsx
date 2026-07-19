import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, Search, Bell, Plus, LogOut, Settings, User, ChevronDown, Sun, Moon } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

const NOTIFS = [
  { icon: '✅', color: 'bg-emerald-500/20 text-emerald-500', text: '5 new students enrolled today', time: '2 min ago', unread: true },
  { icon: '📊', color: 'bg-blue-500/20 text-blue-500',    text: 'Monthly report is ready',        time: '1 hr ago',  unread: true },
  { icon: '⚠️', color: 'bg-amber-500/20 text-amber-500',  text: '3 students have low attendance', time: '3 hrs ago', unread: true },
  { icon: '🏆', color: 'bg-primary-500/20 text-primary-500', text: 'Grade A achievers updated',   time: 'Yesterday', unread: false },
]

export default function Header({ onMenuClick, title, subtitle, onAddStudent }) {
  const { session, logout } = useAuth()
  const { theme, toggle } = useTheme()
  const navigate = useNavigate()
  const [search, setSearch]       = useState('')
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [unread, setUnread]       = useState(3)
  const notifRef   = useRef(null)
  const profileRef = useRef(null)

  useEffect(() => {
    function handler(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  function handleLogout() { logout(); navigate('/login') }

  const dropdownCls = 'absolute right-0 top-12 bg-white dark:bg-[#1a1a2e] border border-slate-200 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-2xl animate-slide-up overflow-hidden z-50'

  return (
    <header className="h-16 bg-white/90 dark:bg-[#12122a]/85 backdrop-blur-md border-b border-slate-200 dark:border-white/[0.06] flex items-center gap-4 px-4 lg:px-6 sticky top-0 z-20 transition-colors duration-200">
      <button onClick={onMenuClick} className="lg:hidden p-2 rounded-lg text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all">
        <Menu size={18} />
      </button>

      <div className="flex-1 min-w-0">
        <h1 className="text-sm font-semibold text-slate-900 dark:text-white truncate">{title}</h1>
        <p className="text-xs text-slate-400 dark:text-white/35 hidden sm:block">{subtitle}</p>
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 w-56 focus-within:border-primary-400 dark:focus-within:border-primary-500/50 transition-all">
        <Search size={14} className="text-slate-400 dark:text-white/30 shrink-0" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search students…"
          className="bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/25 focus:outline-none w-full"
        />
      </div>

      {/* Add Student */}
      {session?.role === 'admin' && (
        <button onClick={onAddStudent}
          className="hidden sm:flex items-center gap-1.5 bg-primary-600 hover:bg-primary-500 text-white text-sm font-medium px-3.5 py-2 rounded-xl transition-all">
          <Plus size={14} /> Add Student
        </button>
      )}

      {/* Theme toggle */}
      <button onClick={toggle}
        className="p-2 rounded-xl text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all"
        title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      {/* Notifications */}
      <div className="relative" ref={notifRef}>
        <button onClick={() => { setNotifOpen(p => !p); setProfileOpen(false); setUnread(0) }}
          className="relative p-2 rounded-xl text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-all">
          <Bell size={18} />
          {unread > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />}
        </button>
        {notifOpen && (
          <div className={`${dropdownCls} w-80`}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-white/[0.07]">
              <span className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</span>
              <button className="text-xs text-primary-600 dark:text-primary-400 hover:text-primary-500">Mark all read</button>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-white/[0.05]">
              {NOTIFS.map((n, i) => (
                <div key={i} className={`flex items-start gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors cursor-pointer ${n.unread ? '' : 'opacity-60'}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0 ${n.color}`}>{n.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-700 dark:text-white/80">{n.text}</p>
                    <p className="text-[10px] text-slate-400 dark:text-white/35 mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Profile */}
      <div className="relative" ref={profileRef}>
        <button onClick={() => { setProfileOpen(p => !p); setNotifOpen(false) }}
          className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-all">
          <div className="w-7 h-7 rounded-lg bg-primary-100 dark:bg-primary-600/30 border border-primary-200 dark:border-primary-500/20 flex items-center justify-center text-xs font-bold text-primary-600 dark:text-primary-400">
            {session?.avatar || 'U'}
          </div>
          <span className="hidden sm:block text-xs font-medium text-slate-600 dark:text-white/70">{session?.name?.split(' ')[0]}</span>
          <ChevronDown size={12} className="text-slate-400 dark:text-white/30 hidden sm:block" />
        </button>
        {profileOpen && (
          <div className={`${dropdownCls} w-56`}>
            <div className="px-4 py-3 border-b border-slate-100 dark:border-white/[0.07]">
              <p className="text-sm font-medium text-slate-900 dark:text-white">{session?.name}</p>
              <p className="text-xs text-slate-400 dark:text-white/40">{session?.email}</p>
            </div>
            {session?.role === 'admin' && (
              <button onClick={() => { navigate('/settings'); setProfileOpen(false) }}
                className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                <Settings size={14} /> Settings
              </button>
            )}
            <button className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
              <User size={14} /> View Profile
            </button>
            <div className="border-t border-slate-100 dark:border-white/[0.07]" />
            <button onClick={handleLogout}
              className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
