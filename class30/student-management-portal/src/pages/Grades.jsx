import React, { useMemo, useState } from 'react'
import { useStudents } from '../context/StudentContext'
import { useAuth } from '../context/AuthContext'
import { StatusBadge, GradeBadge, ProgressBar } from '../components/ui/Badge'
import { Download } from 'lucide-react'

function exportCSV(students) {
  const headers = ['ID','Name','Class','Subject','Marks','Grade','Status']
  const rows = students.map(s => [s.id, `${s.fName} ${s.lName}`, s.class, s.subject, s.marks, s.grade, s.status])
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a'); a.href = url; a.download = 'grades.csv'; a.click()
  URL.revokeObjectURL(url)
}

export default function Grades() {
  const { students, loading } = useStudents()
  const { session } = useAuth()
  const [filterClass, setFC] = useState('')
  const [filterGrade, setFG] = useState('')

  const myStudents = session?.role === 'student' ? students.filter(s => s.id === session.studentId) : students
  const filtered = useMemo(() => {
    let list = [...myStudents].sort((a, b) => b.marks - a.marks)
    if (filterClass) list = list.filter(s => s.class === filterClass)
    if (filterGrade) list = list.filter(s => s.grade === filterGrade)
    return list
  }, [myStudents, filterClass, filterGrade])

  const selectCls = "bg-white dark:bg-[#1e1e35] border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm text-slate-700 dark:text-white/70 focus:outline-none"

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex flex-wrap items-center gap-3">
        {session?.role === 'admin' && (
          <>
            <select value={filterClass} onChange={e => setFC(e.target.value)} className={selectCls}>
              <option value="">All Classes</option>
              {['Class 9','Class 10','Class 11','Class 12'].map(c => <option key={c}>{c}</option>)}
            </select>
            <select value={filterGrade} onChange={e => setFG(e.target.value)} className={selectCls}>
              <option value="">All Grades</option>
              {['A','B','C','D'].map(g => <option key={g}>Grade {g}</option>)}
            </select>
            <button onClick={() => exportCSV(filtered)}
              className="ml-auto flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 rounded-xl transition-all">
              <Download size={13} /> Export CSV
            </button>
          </>
        )}
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-100 dark:border-white/[0.06]">
                {['Student','Class','Subject','Marks','Progress','Grade','Status'].map(h => (
                  <th key={h} className="py-3 px-5 text-left font-medium text-slate-400 dark:text-white/40">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-white/[0.04]">
              {filtered.map((s, i) => (
                <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center text-[10px] font-bold text-slate-400 dark:text-white/40">{i+1}</div>
                      <div className="w-7 h-7 rounded-lg bg-primary-100 dark:bg-primary-600/20 flex items-center justify-center text-[11px] font-bold text-primary-600 dark:text-primary-400 shrink-0">{s.avatar}</div>
                      <div>
                        <p className="font-medium text-slate-800 dark:text-white/80">{s.fName} {s.lName}</p>
                        <p className="text-slate-400 dark:text-white/35">{s.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-5 text-slate-500 dark:text-white/60">{s.class}</td>
                  <td className="py-3 px-5 text-slate-400 dark:text-white/50">{s.subject}</td>
                  <td className="py-3 px-5 text-slate-800 dark:text-white/80 font-bold text-sm">{s.marks}</td>
                  <td className="py-3 px-5 w-32"><ProgressBar value={s.marks} /></td>
                  <td className="py-3 px-5"><GradeBadge grade={s.grade} /></td>
                  <td className="py-3 px-5"><StatusBadge status={s.status} /></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} className="py-16 text-center text-sm text-slate-400 dark:text-white/30">No records found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
