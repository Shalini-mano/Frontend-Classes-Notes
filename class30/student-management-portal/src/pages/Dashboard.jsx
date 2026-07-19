import React, { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStudents } from '../context/StudentContext'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { StatusBadge, GradeBadge, ProgressBar } from '../components/ui/Badge'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts'
import { Users, GraduationCap, TrendingUp, AlertCircle, Plus, FileText, CalendarCheck, CreditCard } from 'lucide-react'

const PURPLE = '#6729ff'
const BLUE   = '#3b82f6'
const GREEN  = '#10b981'
const AMBER  = '#f59e0b'
const RED    = '#ef4444'

const PIE_STATUS_COLORS = { Active: GREEN, Inactive: RED, Pending: AMBER }
const PIE_GRADE_COLORS  = { A: PURPLE, B: BLUE, C: AMBER, D: RED }

function StatCard({ icon: Icon, label, value, sub, gradient, iconBg }) {
  return (
    <div className={`glass-card p-5 flex items-start gap-4 ${gradient}`}>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
        <Icon size={20} className="text-white" />
      </div>
      <div>
        <p className="text-xs text-slate-500 dark:text-white/50 font-medium">{label}</p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5">{value}</p>
        {sub && <p className="text-xs text-slate-400 dark:text-white/40 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-[#1e1e35] border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-xs shadow-xl">
      {label && <p className="text-slate-500 dark:text-white/60 mb-1">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: <span className="text-slate-900 dark:text-white font-semibold">{p.value}</span></p>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const { students, loading } = useStudents()
  const { session } = useAuth()
  const navigate = useNavigate()
  const { theme } = useTheme()

  const tickColor   = theme === 'dark' ? 'rgba(255,255,255,0.45)' : '#94a3b8'
  const gridColor   = theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'
  const legendColor = theme === 'dark' ? 'rgba(255,255,255,0.5)'  : '#64748b'
  const cursorFill  = theme === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)'

  const stats = useMemo(() => {
    const active   = students.filter(s => s.status === 'Active').length
    const avgMarks = students.length ? Math.round(students.reduce((a, s) => a + s.marks, 0) / students.length) : 0
    const lowAtt   = students.filter(s => (s.present / s.totalDays) < 0.75).length
    return { total: students.length, active, avgMarks, lowAtt }
  }, [students])

  const classDist    = useMemo(() => { const m = {}; students.forEach(s => { m[s.class] = (m[s.class] || 0) + 1 }); return Object.entries(m).map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name)) }, [students])
  const statusDist   = useMemo(() => { const m = {}; students.forEach(s => { m[s.status] = (m[s.status] || 0) + 1 }); return Object.entries(m).map(([name, value]) => ({ name, value })) }, [students])
  const gradeDist    = useMemo(() => { const m = {}; students.forEach(s => { m[s.grade] = (m[s.grade] || 0) + 1 }); return ['A','B','C','D'].map(g => ({ name: g, value: m[g] || 0 })) }, [students])
  const enrollTrend  = useMemo(() => ['Feb','Mar','Apr','May','Jun','Jul'].map((m, i) => ({ month: m, new: 3 + i * 2, total: students.length - (5 - i) * 4 })), [students])
  const recent       = useMemo(() => [...students].sort((a, b) => b.joined.localeCompare(a.joined)).slice(0, 5), [students])
  const topPerformers = useMemo(() => [...students].sort((a, b) => b.marks - a.marks).slice(0, 5), [students])

  const quickActions = [
    { icon: Plus,         label: 'Add Student',  sub: 'Enroll new student',  color: 'bg-primary-100 dark:bg-primary-600/20 text-primary-600 dark:text-primary-400', action: () => navigate('/students') },
    { icon: FileText,     label: 'Grade Report', sub: 'View performance',    color: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400',           action: () => navigate('/grades') },
    { icon: CalendarCheck,label: 'Attendance',   sub: 'Track presence',      color: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400', action: () => navigate('/attendance') },
    { icon: CreditCard,   label: 'ID Cards',     sub: 'View all cards',      color: 'bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400',         action: () => navigate('/cards') },
  ]

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-slate-400 dark:text-white/40">Loading dashboard…</p>
      </div>
    </div>
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl h-36 hero-gradient border border-slate-200 dark:border-white/[0.06]">
        <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1400&q=60&auto=format"
          className="absolute inset-0 w-full h-full object-cover opacity-10 dark:opacity-20" alt="" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/70 dark:from-[#0f0f1a]/80 via-transparent to-transparent" />
        <div className="relative h-full flex flex-col justify-center px-8">
          <p className="text-xs text-primary-600 dark:text-primary-400 font-semibold uppercase tracking-wider">Welcome back</p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">Good {new Date().getHours() < 12 ? 'Morning' : 'Afternoon'}, {session?.name?.split(' ')[0]} 👋</h2>
          <p className="text-sm text-slate-500 dark:text-white/50 mt-1">You have {stats.lowAtt} students with low attendance today.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users}         label="Total Students" value={stats.total}          sub="Enrolled"         gradient="stat-card-gradient-purple" iconBg="bg-primary-600/40" />
        <StatCard icon={GraduationCap} label="Active"         value={stats.active}         sub="Currently active" gradient="stat-card-gradient-blue"   iconBg="bg-blue-600/40" />
        <StatCard icon={TrendingUp}    label="Avg Marks"      value={`${stats.avgMarks}%`} sub="Class average"    gradient="stat-card-gradient-green"  iconBg="bg-emerald-600/40" />
        <StatCard icon={AlertCircle}   label="Low Attendance" value={stats.lowAtt}         sub="Below 75%"        gradient="stat-card-gradient-orange" iconBg="bg-amber-600/40" />
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-sm font-semibold text-slate-500 dark:text-white/70 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map(a => (
            <button key={a.label} onClick={a.action}
              className="glass-card p-4 flex items-center gap-3 hover:border-slate-300 dark:hover:border-white/15 transition-all text-left group">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${a.color}`}><a.icon size={16} /></div>
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{a.label}</p>
                <p className="text-[10px] text-slate-400 dark:text-white/40">{a.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Students by Class</h3>
              <p className="text-xs text-slate-400 dark:text-white/40">Current enrollment per class</p>
            </div>
            <span className="text-xl">📚</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={classDist} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="name" tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} width={28} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: cursorFill }} />
              <Bar dataKey="count" name="Students" fill={PURPLE} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Status Distribution</h3>
              <p className="text-xs text-slate-400 dark:text-white/40">Enrollment status breakdown</p>
            </div>
            <span className="text-xl">🎯</span>
          </div>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={160}>
              <PieChart>
                <Pie data={statusDist} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {statusDist.map((entry, i) => <Cell key={i} fill={PIE_STATUS_COLORS[entry.name] || BLUE} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {statusDist.map(s => (
                <div key={s.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: PIE_STATUS_COLORS[s.name] || BLUE }} />
                  <span className="text-xs text-slate-500 dark:text-white/60">{s.name}</span>
                  <span className="text-xs font-semibold text-slate-900 dark:text-white ml-auto">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Grade Distribution</h3>
              <p className="text-xs text-slate-400 dark:text-white/40">Performance breakdown</p>
            </div>
            <span className="text-xl">🏅</span>
          </div>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={160}>
              <PieChart>
                <Pie data={gradeDist} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {gradeDist.map((entry, i) => <Cell key={i} fill={PIE_GRADE_COLORS[entry.name] || BLUE} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {gradeDist.map(g => (
                <div key={g.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: PIE_GRADE_COLORS[g.name] || BLUE }} />
                  <span className="text-xs text-slate-500 dark:text-white/60">Grade {g.name}</span>
                  <span className="text-xs font-semibold text-slate-900 dark:text-white ml-auto">{g.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Enrollment Trend</h3>
              <p className="text-xs text-slate-400 dark:text-white/40">New vs cumulative — last 6 months</p>
            </div>
            <span className="text-xl">📈</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={enrollTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} width={28} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="new"   name="New"   stroke={PURPLE} strokeWidth={2} dot={{ fill: PURPLE, r: 3 }} />
              <Line type="monotone" dataKey="total" name="Total" stroke={GREEN}  strokeWidth={2} dot={{ fill: GREEN,  r: 3 }} />
              <Legend wrapperStyle={{ fontSize: '11px', color: legendColor }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent + Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Admissions</h3>
              <p className="text-xs text-slate-400 dark:text-white/40">Latest students enrolled</p>
            </div>
            <button onClick={() => navigate('/students')} className="text-xs text-primary-600 dark:text-primary-400 hover:text-primary-500 transition-colors">View all →</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-white/[0.06]">
                  {['Student','Class','Marks','Grade','Status','Joined'].map(h => (
                    <th key={h} className="pb-3 text-left font-medium text-slate-400 dark:text-white/40 pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-white/[0.04]">
                {recent.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors">
                    <td className="py-2.5 pr-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-primary-100 dark:bg-primary-600/20 flex items-center justify-center text-[10px] font-bold text-primary-600 dark:text-primary-400 shrink-0">{s.avatar}</div>
                        <div>
                          <p className="font-medium text-slate-800 dark:text-white/80">{s.fName} {s.lName}</p>
                          <p className="text-slate-400 dark:text-white/35">{s.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 pr-4 text-slate-500 dark:text-white/60 whitespace-nowrap">{s.class}</td>
                    <td className="py-2.5 pr-4 text-slate-700 dark:text-white/80 font-medium">{s.marks}</td>
                    <td className="py-2.5 pr-4"><GradeBadge grade={s.grade} /></td>
                    <td className="py-2.5 pr-4"><StatusBadge status={s.status} /></td>
                    <td className="py-2.5 text-slate-400 dark:text-white/40 whitespace-nowrap">{s.joined}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Top Performers</h3>
              <p className="text-xs text-slate-400 dark:text-white/40">Highest marks</p>
            </div>
            <span>🏆</span>
          </div>
          <div className="space-y-3">
            {topPerformers.map((s, i) => (
              <div key={s.id} className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${i === 0 ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400' : i === 1 ? 'bg-slate-100 dark:bg-slate-500/20 text-slate-500 dark:text-slate-400' : 'bg-orange-100 dark:bg-orange-700/20 text-orange-600 dark:text-orange-400'}`}>{i + 1}</div>
                <div className="w-7 h-7 rounded-lg bg-primary-100 dark:bg-primary-600/20 flex items-center justify-center text-[10px] font-bold text-primary-600 dark:text-primary-400 shrink-0">{s.avatar}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-800 dark:text-white/80 truncate">{s.fName} {s.lName}</p>
                  <ProgressBar value={s.marks} />
                </div>
                <span className="text-xs font-bold text-slate-600 dark:text-white/70 shrink-0">{s.marks}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
