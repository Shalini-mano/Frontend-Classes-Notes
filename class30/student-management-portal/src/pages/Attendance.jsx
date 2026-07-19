import React, { useMemo } from 'react'
import { useStudents } from '../context/StudentContext'
import { useAuth } from '../context/AuthContext'
import { ProgressBar } from '../components/ui/Badge'

export default function Attendance() {
  const { students, loading } = useStudents()
  const { session } = useAuth()

  const list = session?.role === 'student' ? students.filter(s => s.id === session.studentId) : students
  const sorted = useMemo(() => [...list].sort((a, b) => (a.present / a.totalDays) - (b.present / b.totalDays)), [list])

  function attColor(pct) {
    if (pct >= 0.85) return 'text-emerald-600 dark:text-emerald-400'
    if (pct >= 0.75) return 'text-amber-600 dark:text-amber-400'
    return 'text-red-600 dark:text-red-400'
  }

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Students', value: list.length,                                                        color: 'text-slate-900 dark:text-white' },
          { label: 'Above 85%',      value: list.filter(s => s.present/s.totalDays >= 0.85).length,             color: 'text-emerald-600 dark:text-emerald-400' },
          { label: '75–85%',         value: list.filter(s => { const p=s.present/s.totalDays; return p>=0.75&&p<0.85 }).length, color: 'text-amber-600 dark:text-amber-400' },
          { label: 'Below 75%',      value: list.filter(s => s.present/s.totalDays < 0.75).length,              color: 'text-red-600 dark:text-red-400' },
        ].map(stat => (
          <div key={stat.label} className="glass-card p-4">
            <p className="text-xs text-slate-400 dark:text-white/40 mb-1">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[500px]">
            <thead>
              <tr className="border-b border-slate-100 dark:border-white/[0.06]">
                {['Student','Class','Present','Absent','Total Days','Attendance %'].map(h => (
                  <th key={h} className="py-3 px-5 text-left font-medium text-slate-400 dark:text-white/40">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-white/[0.04]">
              {sorted.map(s => {
                const pct = s.present / s.totalDays
                const absent = s.totalDays - s.present
                return (
                  <tr key={s.id} className={`hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors ${pct < 0.75 ? 'bg-red-50/50 dark:bg-red-500/[0.02]' : ''}`}>
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-primary-100 dark:bg-primary-600/20 flex items-center justify-center text-[11px] font-bold text-primary-600 dark:text-primary-400 shrink-0">{s.avatar}</div>
                        <div>
                          <p className="font-medium text-slate-800 dark:text-white/80">{s.fName} {s.lName}</p>
                          <p className="text-slate-400 dark:text-white/35">{s.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-5 text-slate-500 dark:text-white/60">{s.class}</td>
                    <td className="py-3 px-5 text-emerald-600 dark:text-emerald-400 font-semibold">{s.present}</td>
                    <td className="py-3 px-5 text-red-600 dark:text-red-400 font-semibold">{absent}</td>
                    <td className="py-3 px-5 text-slate-500 dark:text-white/60">{s.totalDays}</td>
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-24"><ProgressBar value={s.present} max={s.totalDays} /></div>
                        <span className={`font-bold text-sm ${attColor(pct)}`}>{Math.round(pct * 100)}%</span>
                        {pct < 0.75 && <span className="text-[9px] font-bold bg-red-50 dark:bg-red-500/15 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-500/20 px-1.5 py-0.5 rounded-full">LOW</span>}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
