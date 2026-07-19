import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { fetchStudents, createStudent, updateStudent, deleteStudent } from '../api/mockApi'

const StudentContext = createContext(null)

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  const load = useCallback(async () => {
    try {
      setLoading(true)
      const data = await fetchStudents()
      setStudents(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  async function addStudent(data) {
    const s = await createStudent(data)
    setStudents(prev => [...prev, s])
    return s
  }

  async function editStudent(id, data) {
    const s = await updateStudent(id, data)
    setStudents(prev => prev.map(x => x.id === id ? s : x))
    return s
  }

  async function removeStudent(id) {
    await deleteStudent(id)
    setStudents(prev => prev.filter(x => x.id !== id))
  }

  return (
    <StudentContext.Provider value={{ students, loading, error, addStudent, editStudent, removeStudent, reload: load }}>
      {children}
    </StudentContext.Provider>
  )
}

export function useStudents() {
  return useContext(StudentContext)
}
