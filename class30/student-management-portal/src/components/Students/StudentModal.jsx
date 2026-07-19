import React, { useState, useEffect } from 'react'
import { Modal } from '../ui/Modal'
import { CLASSES, SUBJECTS, STATUSES } from '../../api/mockApi'

const EMPTY = { fName:'', lName:'', email:'', phone:'', class:'', subject:'Mathematics', marks:70, status:'Active', dob:'', roll:'', address:'' }

function Field({ label, children, error }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-500 dark:text-white/50 mb-1.5">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{error}</p>}
    </div>
  )
}

function Input({ ...props }) {
  return <input {...props} className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/25 focus:outline-none focus:border-primary-500/60 focus:ring-1 focus:ring-primary-500/20 transition-all" />
}

function Select({ children, ...props }) {
  return (
    <select {...props} className="w-full bg-white dark:bg-[#1e1e35] border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-primary-500/60 transition-all">
      {children}
    </select>
  )
}

export default function StudentModal({ open, onClose, onSave, initial }) {
  const [form, setForm]     = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const isEdit = !!initial

  useEffect(() => {
    if (open) { setForm(initial ? { ...EMPTY, ...initial } : EMPTY); setErrors({}) }
  }, [open, initial])

  function set(field) { return e => setForm(p => ({ ...p, [field]: e.target.value })) }

  function validate() {
    const e = {}
    if (!form.fName.trim()) e.fName = 'Required'
    if (!form.lName.trim()) e.lName = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.class) e.class = 'Required'
    if (form.marks === '' || isNaN(form.marks) || +form.marks < 0 || +form.marks > 100) e.marks = '0–100'
    return e
  }

  async function handleSave() {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setSaving(true)
    try { await onSave({ ...form, marks: Number(form.marks) }); onClose() }
    finally { setSaving(false) }
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? 'Edit Student' : 'Add New Student'}>
      <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[65vh] overflow-y-auto">
        <Field label="First Name *" error={errors.fName}><Input value={form.fName} onChange={set('fName')} placeholder="First name" /></Field>
        <Field label="Last Name *"  error={errors.lName}><Input value={form.lName} onChange={set('lName')} placeholder="Last name" /></Field>
        <Field label="Email *"      error={errors.email}><Input type="email" value={form.email} onChange={set('email')} placeholder="student@school.edu" /></Field>
        <Field label="Phone"><Input value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" /></Field>
        <Field label="Class *" error={errors.class}>
          <Select value={form.class} onChange={set('class')}>
            <option value="">Select class</option>
            {CLASSES.map(c => <option key={c}>{c}</option>)}
          </Select>
        </Field>
        <Field label="Subject">
          <Select value={form.subject} onChange={set('subject')}>
            {SUBJECTS.map(s => <option key={s}>{s}</option>)}
          </Select>
        </Field>
        <Field label="Marks (0–100)" error={errors.marks}><Input type="number" min="0" max="100" value={form.marks} onChange={set('marks')} placeholder="75" /></Field>
        <Field label="Status">
          <Select value={form.status} onChange={set('status')}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </Select>
        </Field>
        <Field label="Date of Birth"><Input type="date" value={form.dob} onChange={set('dob')} /></Field>
        <Field label="Roll Number"><Input value={form.roll} onChange={set('roll')} placeholder="2024001" /></Field>
        <Field label="Address"><Input value={form.address} onChange={set('address')} placeholder="Street, City, State" /></Field>
      </div>
      <div className="px-6 py-4 border-t border-slate-100 dark:border-white/[0.07] flex justify-end gap-3">
        <button onClick={onClose} className="px-4 py-2 text-sm text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/10 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all">Cancel</button>
        <button onClick={handleSave} disabled={saving}
          className="px-5 py-2 text-sm font-semibold bg-primary-600 hover:bg-primary-500 disabled:opacity-60 text-white rounded-xl transition-all flex items-center gap-2">
          {saving && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
          {isEdit ? 'Save Changes' : 'Add Student'}
        </button>
      </div>
    </Modal>
  )
}
