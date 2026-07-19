import React, { useMemo } from 'react'
import { useStudents } from '../context/StudentContext'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { ProgressBar } from '../components/ui/Badge'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts'
import { BookOpen, CalendarCheck, Trophy, TrendingUp } from 'lucide-react'

const PURPLE = '#6729ff'
const GREEN  = '#10b981'
const RED    = '#ef4444'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-[#1e1e35] border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-xs shadow-xl">
      {label && <p className="text-slate-500 dark:text-white/60 mb-1">{label}</p>}
      {payload.map((p, i) => <p key={i} style={{ color: p.color }}>{p.name}: <span className="font-semibold text-slate-900 dark:text-white">{p.value}</span></p>)}
    </div>
  )
}

export default function StudentDashboard() {
  const { students, loading } = useStudents()
  const { session } = useAuth()
  const { theme } = useTheme()

  const tickColor = theme === 'dark' ? 'rgba(255,255,255,0.45)' : '#94a3b8'
  const gridColor = theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'

  const me = useMemo(() => students.find(s => s.id === session?.studentId), [students, session])
  const classmates = useMemo(() => students.filter(s => me && s.class === me.class), [students, me])
  const rank = useMemo(() => {
    if (!me) return null
    const sorted = [...classmates].sort((a, b) => b.marks - a.marks)
    return sorted.findIndex(s => s.id === me.id) + 1
  }, [me, classmates])

  const attPct  = me ? Math.round((me.present / me.totalDays) * 100) : 0
  const classAvg = classmates.length ? Math.round(classmates.reduce((a, s) => a + s.marks, 0) / classmates.length) : 0

  const subjectData = [
    { subject: me?.subject || 'Subject', score: me?.marks || 0, avg: classAvg, fullMark: 100 },
    { subject: 'Attendance',   score: attPct, avg: 82, fullMark: 100 },
    { subject: 'Participation',score: 75,     avg: 68, fullMark: 100 },
    { subject: 'Assignments',  score: 88,     avg: 72, fullMark: 100 },
    { subject: 'Projects',     score: 80,     avg: 74, fullMark: 100 },
  ]

  const attData = [
    { name: 'Present', value: me?.present || 0 },
    { name: 'Absent',  value: me ? (me.totalDays - me.present) : 0 },
  ]

  const monthlyAtt = ['Feb','Mar','Apr','May','Jun','Jul'].map((m, i) => ({ month: m, att: 70 + Math.floor(Math.sin(i) * 15) }))
  const topRanks   = useMemo(() => [...classmates].sort((a, b) => b.marks - a.marks).slice(0, 5), [classmates])

  const announcements = [
    { icon: '📋', text: 'Semester exams scheduled next week', time: '2 days ago' },
    { icon: '🏆', text: 'Grade A achievers report updated',   time: 'Yesterday' },
    { icon: '📢', text: 'New course materials uploaded',      time: '3 hrs ago' },
  ]

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>
  if (!me)     return <div className="flex items-center justify-center h-64 text-slate-400 dark:text-white/40 text-sm">Student data not found.</div>

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative overflow-hidden rounded-2xl h-32 hero-gradient border border-slate-200 dark:border-white/[0.06]">
        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&q=60&auto=format"
          className="absolute inset-0 w-full h-full object-cover opacity-10 dark:opacity-15" alt="" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/70 dark:from-[#0f0f1a]/80 via-transparent to-transparent" />
        <div className="relative h-full flex flex-col justify-center px-8">
          <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold">Welcome back</p>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">Hello, {me.fName}! 🎓</h2>
          <p className="text-sm text-slate-500 dark:text-white/50 mt-0.5">{me.class} · {me.subject}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Trophy,        label: 'My Marks',  value: me.marks,                sub: `Grade ${me.grade}`,                      bg: 'bg-primary-600/40' },
          { icon: TrendingUp,    label: 'Class Avg', value: classAvg,                sub: `Rank ${rank} of ${classmates.length}`,   bg: 'bg-blue-600/40' },
          { icon: CalendarCheck, label: 'Attendance',value: `${attPct}%`,            sub: `${me.present}/${me.totalDays} days`,     bg: 'bg-emerald-600/40' },
          { icon: BookOpen,      label: 'Subject',   value: me.subject.split(' ')[0], sub: me.class,                                bg: 'bg-amber-600/40' },
        ].map(s => (
          <div key={s.label} className="glass-card p-4 flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${s.bg}`}>
              <s.icon size={18} className="text-white" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-white/50">{s.label}</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">{s.value}</p>
              <p className="text-[10px] text-slate-400 dark:text-white/35">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">My Performance vs Class</h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={subjectData}>
              <PolarGrid stroke={gridColor} />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: tickColor }} />
              <Radar name="Me" dataKey="score" stroke={PURPLE} fill={PURPLE} fillOpacity={0.2} strokeWidth={2} />
              <Radar name="Class Avg" dataKey="avg" stroke={GREEN} fill={GREEN} fillOpacity={0.1} strokeWidth={1.5} strokeDasharray="4 2" />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">This Month's Attendance</h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={160}>
              <PieChart>
                <Pie data={attData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  <Cell fill={GREEN} />
                  <Cell fill={RED} />
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {attData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: i === 0 ? GREEN : RED }} />
                  <span className="text-xs text-slate-500 dark:text-white/60">{d.name}</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white ml-auto">{d.value} days</span>
                </div>
              ))}
              <div className="pt-2 border-t border-slate-100 dark:border-white/[0.06]">
                <p className={`text-2xl font-bold ${attPct >= 75 ? 'text-emerald-500' : 'text-red-500'}`}>{attPct}%</p>
                <p className="text-xs text-slate-400 dark:text-white/40">Overall attendance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Monthly Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={monthlyAtt} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} domain={[0,100]} width={28} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="att" name="Attendance %" fill={PURPLE} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Class Rankings</h3>
          <div className="space-y-3">
            {topRanks.map((s, i) => (
              <div key={s.id} className={`flex items-center gap-3 ${s.id === me.id ? 'bg-primary-50 dark:bg-primary-600/10 border border-primary-200 dark:border-primary-500/20 rounded-xl px-2 py-1 -mx-2' : ''}`}>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${i===0?'bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400':i===1?'bg-slate-100 dark:bg-slate-500/20 text-slate-500 dark:text-slate-400':'bg-orange-100 dark:bg-orange-700/20 text-orange-600 dark:text-orange-400'}`}>{i+1}</div>
                <div className="w-7 h-7 rounded-lg bg-primary-100 dark:bg-primary-600/20 flex items-center justify-center text-[11px] font-bold text-primary-600 dark:text-primary-400 shrink-0">{s.avatar}</div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-medium truncate ${s.id===me.id?'text-primary-700 dark:text-primary-400':'text-slate-700 dark:text-white/70'}`}>{s.fName} {s.lName}{s.id===me.id?' (You)':''}</p>
                  <ProgressBar value={s.marks} />
                </div>
                <span className="text-xs font-bold text-slate-600 dark:text-white/70 shrink-0">{s.marks}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">👤 My Details</h3>
          <div className="space-y-2 text-xs">
            {[['Student ID',me.id],['Email',me.email],['Phone',me.phone],['Date of Birth',me.dob],['Roll Number',me.roll],['Address',me.address]].map(([label,val])=>(
              <div key={label} className="flex justify-between py-1.5 border-b border-slate-50 dark:border-white/[0.04] last:border-0">
                <span className="text-slate-400 dark:text-white/40">{label}</span>
                <span className="text-slate-700 dark:text-white/70 text-right max-w-[60%] truncate">{val||'—'}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">📢 Announcements</h3>
          <div className="space-y-3">
            {announcements.map((a,i)=>(
              <div key={i} className="flex items-start gap-3 py-2 border-b border-slate-50 dark:border-white/[0.04] last:border-0">
                <span className="text-lg shrink-0">{a.icon}</span>
                <div>
                  <p className="text-xs text-slate-600 dark:text-white/70">{a.text}</p>
                  <p className="text-[10px] text-slate-400 dark:text-white/35 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
