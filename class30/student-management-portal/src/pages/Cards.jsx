import React, { useMemo, useState } from 'react'
import { useStudents } from '../context/StudentContext'
import { useAuth } from '../context/AuthContext'
import { StatusBadge, GradeBadge } from '../components/ui/Badge'
import { Search, GraduationCap } from 'lucide-react'

function IDCard({ s }) {
  const attPct = Math.round((s.present / s.totalDays) * 100)
  return (
    <div className="glass-card p-5 hover:border-slate-300 dark:hover:border-white/15 transition-all relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-600 to-blue-600 rounded-t-2xl" />
      <div className="flex items-start justify-between mb-4 mt-1">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-600/20 border border-primary-200 dark:border-primary-500/20 flex items-center justify-center text-base font-bold text-primary-600 dark:text-primary-400">
            {s.avatar}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{s.fName} {s.lName}</p>
            <p className="text-xs text-slate-400 dark:text-white/40 font-mono mt-0.5">{s.id}</p>
          </div>
        </div>
        <StatusBadge status={s.status} />
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs border-t border-slate-100 dark:border-white/[0.06] pt-4">
        {[
          { label: 'Class',    value: s.class   },
          { label: 'Subject',  value: s.subject  },
          { label: 'Roll No.', value: s.roll     },
          { label: 'DOB',      value: s.dob      },
        ].map(f => (
          <div key={f.label}>
            <p className="text-slate-400 dark:text-white/30">{f.label}</p>
            <p className="text-slate-700 dark:text-white/70 font-medium mt-0.5 truncate">{f.value || '—'}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 dark:border-white/[0.06]">
        <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-white/40">
          <span>Marks: <span className="text-slate-700 dark:text-white/70 font-semibold">{s.marks}</span></span>
          <span>•</span>
          <span>Att: <span className={`font-semibold ${attPct >= 75 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{attPct}%</span></span>
        </div>
        <GradeBadge grade={s.grade} />
      </div>

      <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-slate-100 dark:border-white/[0.06]">
        <div className="w-5 h-5 rounded bg-primary-600 flex items-center justify-center">
          <GraduationCap size={11} className="text-white" />
        </div>
        <span className="text-[10px] text-slate-400 dark:text-white/30">GUVI HCL Student Management Portal</span>
      </div>
    </div>
  )
}

export default function Cards() {
  const { students, loading } = useStudents()
  const { session } = useAuth()
  const [search, setSearch] = useState('')

  const list = useMemo(() => {
    const base = session?.role === 'student' ? students.filter(s => s.id === session.studentId) : students
    if (!search) return base
    return base.filter(s => `${s.fName} ${s.lName} ${s.id}`.toLowerCase().includes(search.toLowerCase()))
  }, [students, session, search])

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="space-y-4 animate-fade-in">
      {session?.role === 'admin' && (
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 max-w-xs focus-within:border-primary-400 dark:focus-within:border-primary-500/50 transition-all">
          <Search size={13} className="text-slate-400 dark:text-white/30 shrink-0" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search students…" className="bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/25 focus:outline-none w-full" />
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {list.map(s => <IDCard key={s.id} s={s} />)}
        {list.length === 0 && <div className="col-span-full py-20 text-center text-sm text-slate-400 dark:text-white/30">No cards found.</div>}
      </div>
    </div>
  )
}
