import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const ADMIN_CREDS = { email: 'admin@guvihcl.com', password: 'Admin@123' }
const STUDENT_PASSWORD = 'Student@123'

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try { return JSON.parse(localStorage.getItem('smp_session')) } catch { return null }
  })

  function login(email, password, role, students = []) {
    const e = (email || '').trim().toLowerCase()
    if (role === 'admin') {
      if (e === ADMIN_CREDS.email && password === ADMIN_CREDS.password) {
        const s = { role: 'admin', email: e, name: 'Admin User', avatar: 'AD' }
        localStorage.setItem('smp_session', JSON.stringify(s))
        setSession(s)
        return { ok: true }
      }
      return { ok: false, error: 'Invalid credentials. Try admin@guvihcl.com / Admin@123' }
    }
    // student login
    const student = students.find(s =>
      (s.email && s.email.toLowerCase() === e) || s.id.toLowerCase() === e
    )
    if (student && (password === STUDENT_PASSWORD || password === student.id)) {
      const s = { role: 'student', email: e, name: `${student.fName} ${student.lName}`, avatar: student.avatar, studentId: student.id }
      localStorage.setItem('smp_session', JSON.stringify(s))
      setSession(s)
      return { ok: true }
    }
    return { ok: false, error: 'Use Student ID (e.g. STU1001) as email and Student@123 as password' }
  }

  function logout() {
    localStorage.removeItem('smp_session')
    setSession(null)
  }

  return (
    <AuthContext.Provider value={{ session, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
