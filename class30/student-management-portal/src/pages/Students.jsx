import React, { useState, useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import { useStudents } from '../context/StudentContext'
import { useToast } from '../components/ui/Toast'
import { StatusBadge, GradeBadge, ProgressBar } from '../components/ui/Badge'
import StudentModal from '../components/Students/StudentModal'
import { Modal } from '../components/ui/Modal'
import { Search, Download, Pencil, Trash2, ChevronLeft, ChevronRight, Filter } from 'lucide-react'

const PER_PAGE = 8

function exportCSV(students) {
  const headers = ['ID','First Name','Last Name','Email','Class','Subject','Marks','Grade','Status','Joined']
  const rows = students.map(s => [s.id, s.fName, s.lName, s.email, s.class, s.subject, s.marks, s.grade, s.status, s.joined])
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a'); a.href = url; a.download = 'students.csv'; a.click()
  URL.revokeObjectURL(url)
}

export default function Students() {
  const { students, loading, addStudent, editStudent, removeStudent } = useStudents()
  const { addStudentOpen, setAddStudentOpen } = useOutletContext()
  const toast = useToast()

  const [search, setSearch]   = useState('')
  const [filterClass, setFC]  = useState('')
  const [filterStatus, setFS] = useState('')
  const [filterGrade, setFG]  = useState('')
  const [sortKey, setSortKey] = useState('joined')
  const [sortDir, setSortDir] = useState('desc')
  const [page, setPage]       = useState(1)
  const [editTarget, setEditTarget]     = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting]         = useState(false)

  function handleSort(key) {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }

  const filtered = useMemo(() => {
    let list = [...students]
    if (search)       list = list.filter(s => `${s.fName} ${s.lName} ${s.id}`.toLowerCase().includes(search.toLowerCase()))
    if (filterClass)  list = list.filter(s => s.class === filterClass)
    if (filterStatus) list = list.filter(s => s.status === filterStatus)
    if (filterGrade)  list = list.filter(s => s.grade === filterGrade)
    list.sort((a, b) => {
      const va = a[sortKey] ?? '', vb = b[sortKey] ?? ''
      const cmp = typeof va === 'number' ? va - vb : String(va).localeCompare(String(vb))
      return sortDir === 'asc' ? cmp : -cmp
    })
    return list
  }, [students, search, filterClass, filterStatus, filterGrade, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const pageData   = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  function clearFilters() { setSearch(''); setFC(''); setFS(''); setFG(''); setPage(1) }

  const selectCls = "bg-white dark:bg-[#1e1e35] border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm text-slate-700 dark:text-white/70 focus:outline-none focus:border-primary-400 dark:focus:border-primary-500/50 transition-all"

  function SortTh({ label, field }) {
    const active = sortKey === field
    return (
      <th className="pb-3 pr-4 text-left whitespace-nowrap cursor-pointer select-none group" onClick={() => handleSort(field)}>
        <span className={`flex items-center gap-1 text-xs font-medium transition-colors ${active ? 'text-primary-600 dark:text-primary-400' : 'text-slate-400 dark:text-white/40 group-hover:text-slate-600 dark:group-hover:text-white/70'}`}>
          {label} <span className="opacity-50">{active ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}</span>
        </span>
      </th>
    )
  }

  async function handleAdd(data) {
    await addStudent(data); toast('Student added successfully'); setAddStudentOpen(false); setPage(1)
  }
  async function handleEdit(data) {
    await editStudent(editTarget.id, data); toast('Student updated'); setEditTarget(null)
  }
  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try { await removeStudent(deleteTarget.id); toast('Student deleted', 'error'); setDeleteTarget(null) }
    finally { setDeleting(false) }
  }

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 flex-1 min-w-[180px] max-w-xs focus-within:border-primary-400 dark:focus-within:border-primary-500/50 transition-all">
          <Search size={13} className="text-slate-400 dark:text-white/30 shrink-0" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search by name or ID…" className="bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/25 focus:outline-none w-full" />
        </div>
        {[
          { value: filterClass,  set: v => { setFC(v); setPage(1) },  options: ['Class 9','Class 10','Class 11','Class 12'], placeholder: 'All Classes' },
          { value: filterStatus, set: v => { setFS(v); setPage(1) },  options: ['Active','Inactive','Pending'],             placeholder: 'All Status'  },
          { value: filterGrade,  set: v => { setFG(v); setPage(1) },  options: ['A','B','C','D'],                           placeholder: 'All Grades'  },
        ].map((f, i) => (
          <select key={i} value={f.value} onChange={e => f.set(e.target.value)} className={selectCls}>
            <option value="">{f.placeholder}</option>
            {f.options.map(o => <option key={o}>{o}</option>)}
          </select>
        ))}
        {(search || filterClass || filterStatus || filterGrade) && (
          <button onClick={clearFilters} className="px-3 py-2 text-xs text-slate-500 dark:text-white/50 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all flex items-center gap-1">
            <Filter size={12} /> Clear
          </button>
        )}
        <div className="ml-auto">
          <button onClick={() => exportCSV(filtered)}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/10 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 rounded-xl transition-all">
            <Download size={13} /> CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-100 dark:border-white/[0.06]">
                <th className="pl-5 pb-3 pr-4 text-left"><SortTh label="Student" field="fName" /></th>
                <SortTh label="ID"    field="id" />
                <SortTh label="Class" field="class" />
                <th className="pb-3 pr-4 text-left text-xs font-medium text-slate-400 dark:text-white/40">Subject</th>
                <SortTh label="Marks" field="marks" />
                <SortTh label="Grade" field="grade" />
                <th className="pb-3 pr-4 text-left text-xs font-medium text-slate-400 dark:text-white/40">Progress</th>
                <th className="pb-3 pr-4 text-left text-xs font-medium text-slate-400 dark:text-white/40">Status</th>
                <SortTh label="Joined" field="joined" />
                <th className="pb-3 pr-5 text-left text-xs font-medium text-slate-400 dark:text-white/40">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-white/[0.04]">
              {pageData.map(s => (
                <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors group">
                  <td className="pl-5 py-3 pr-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-600/20 flex items-center justify-center text-[11px] font-bold text-primary-600 dark:text-primary-400 shrink-0">{s.avatar}</div>
                      <div>
                        <p className="font-medium text-slate-800 dark:text-white/80">{s.fName} {s.lName}</p>
                        <p className="text-slate-400 dark:text-white/35">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-slate-400 dark:text-white/50 font-mono">{s.id}</td>
                  <td className="py-3 pr-4 text-slate-500 dark:text-white/60 whitespace-nowrap">{s.class}</td>
                  <td className="py-3 pr-4 text-slate-400 dark:text-white/50 whitespace-nowrap">{s.subject}</td>
                  <td className="py-3 pr-4 text-slate-700 dark:text-white/80 font-semibold">{s.marks}</td>
                  <td className="py-3 pr-4"><GradeBadge grade={s.grade} /></td>
                  <td className="py-3 pr-4 w-28"><ProgressBar value={s.marks} /></td>
                  <td className="py-3 pr-4"><StatusBadge status={s.status} /></td>
                  <td className="py-3 pr-4 text-slate-400 dark:text-white/40 whitespace-nowrap">{s.joined}</td>
                  <td className="py-3 pr-5">
                    <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setEditTarget(s)} className="p-1.5 rounded-lg text-slate-400 dark:text-white/40 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all"><Pencil size={13} /></button>
                      <button onClick={() => setDeleteTarget(s)} className="p-1.5 rounded-lg text-slate-400 dark:text-white/40 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {pageData.length === 0 && (
                <tr><td colSpan={10} className="py-16 text-center text-sm text-slate-400 dark:text-white/30">No students match the current filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
          <p className="text-xs text-slate-400 dark:text-white/40">Showing {((page-1)*PER_PAGE)+1}–{Math.min(page*PER_PAGE, filtered.length)} of {filtered.length}</p>
          <div className="flex items-center gap-1">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="p-1.5 rounded-lg text-slate-400 dark:text-white/40 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"><ChevronLeft size={14} /></button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
              .reduce((acc, p, i, arr) => { if (i > 0 && arr[i-1] !== p-1) acc.push('…'); acc.push(p); return acc }, [])
              .map((p, i) => p === '…'
                ? <span key={i} className="px-1 text-slate-400 dark:text-white/30 text-xs">…</span>
                : <button key={p} onClick={() => setPage(p)} className={`w-7 h-7 rounded-lg text-xs font-medium transition-all ${page === p ? 'bg-primary-600 text-white' : 'text-slate-500 dark:text-white/40 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'}`}>{p}</button>
              )}
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="p-1.5 rounded-lg text-slate-400 dark:text-white/40 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"><ChevronRight size={14} /></button>
          </div>
        </div>
      </div>

      <StudentModal open={addStudentOpen}  onClose={() => setAddStudentOpen(false)} onSave={handleAdd} />
      <StudentModal open={!!editTarget}    onClose={() => setEditTarget(null)}      onSave={handleEdit} initial={editTarget} />

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Student" maxWidth="max-w-sm">
        <div className="px-6 py-6 text-center">
          <div className="w-14 h-14 rounded-full bg-red-50 dark:bg-red-500/10 flex items-center justify-center mx-auto mb-4">
            <Trash2 size={24} className="text-red-500" />
          </div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Are you sure?</p>
          <p className="text-xs text-slate-500 dark:text-white/50 leading-relaxed">
            You are about to permanently delete <span className="text-slate-900 dark:text-white font-medium">{deleteTarget?.fName} {deleteTarget?.lName}</span>. This cannot be undone.
          </p>
        </div>
        <div className="px-6 py-4 border-t border-slate-100 dark:border-white/[0.07] flex justify-end gap-3">
          <button onClick={() => setDeleteTarget(null)} className="px-4 py-2 text-sm text-slate-600 dark:text-white/60 border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all">Cancel</button>
          <button onClick={handleDelete} disabled={deleting} className="px-4 py-2 text-sm font-semibold bg-red-600 hover:bg-red-500 disabled:opacity-60 text-white rounded-xl transition-all flex items-center gap-2">
            {deleting && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />} Delete
          </button>
        </div>
      </Modal>
    </div>
  )
}
