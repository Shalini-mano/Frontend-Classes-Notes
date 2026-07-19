import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useStudents } from '../context/StudentContext'
import { useTheme } from '../context/ThemeContext'
import { Eye, EyeOff, GraduationCap, Sun, Moon } from 'lucide-react'

export default function Login() {
  const { login } = useAuth()
  const { students } = useStudents()
  const { theme, toggle } = useTheme()
  const navigate = useNavigate()

  const [tab, setTab]           = useState('admin')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 400))
    const res = login(email, password, tab, students)
    setLoading(false)
    if (res.ok) navigate('/')
    else setError(res.error)
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0f0f1a] hero-gradient flex items-center justify-center p-4 transition-colors duration-200">
      {/* Blobs — visible only in dark */}
      <div className="fixed top-0 left-0 w-[600px] h-[600px] bg-primary-600/10 dark:bg-primary-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Theme toggle */}
      <button onClick={toggle}
        className="fixed top-4 right-4 p-2.5 rounded-xl bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm">
        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      </button>

      <div className="relative w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-600 mb-4 shadow-lg shadow-primary-600/30">
            <GraduationCap size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">GUVI HCL</h1>
          <p className="text-slate-500 dark:text-white/50 text-sm mt-1">Student Management Portal</p>
        </div>

        <div className="bg-white dark:bg-[#1a1a2e] border border-slate-200 dark:border-white/10 rounded-2xl shadow-xl dark:shadow-none p-8">
          {/* Tabs */}
          <div className="flex bg-slate-100 dark:bg-white/5 rounded-xl p-1 mb-6 gap-1">
            {['admin', 'student'].map(t => (
              <button key={t}
                onClick={() => { setTab(t); setError(''); setEmail(''); setPassword('') }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all capitalize ${tab === t ? 'bg-primary-600 text-white shadow' : 'text-slate-500 dark:text-white/50 hover:text-slate-900 dark:hover:text-white'}`}
              >
                {t === 'admin' ? '⚙️ Admin' : '🎓 Student'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-white/60 mb-1.5">
                {tab === 'admin' ? 'Email Address' : 'Email or Student ID'}
              </label>
              <input
                type="text"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder={tab === 'admin' ? 'admin@guvihcl.com' : 'STU1001 or student@school.edu'}
                required
                className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/25 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-white/60 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 pr-10 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/25 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-all"
                />
                <button type="button" onClick={() => setShowPw(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/30 hover:text-slate-600 dark:hover:text-white/60 transition-colors">
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-600 dark:text-red-400">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full bg-primary-600 hover:bg-primary-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-xl transition-all mt-2 flex items-center justify-center gap-2">
              {loading ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Signing in…</> : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 p-4 bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/[0.06] rounded-xl text-xs text-slate-400 dark:text-white/40 space-y-1">
            <p className="font-medium text-slate-600 dark:text-white/60">Demo Credentials</p>
            <p>Admin: <span className="text-slate-700 dark:text-white/70">admin@guvihcl.com</span> / <span className="text-slate-700 dark:text-white/70">Admin@123</span></p>
            <p>Student: <span className="text-slate-700 dark:text-white/70">STU1001</span> / <span className="text-slate-700 dark:text-white/70">Student@123</span></p>
          </div>
        </div>
      </div>
    </div>
  )
}
