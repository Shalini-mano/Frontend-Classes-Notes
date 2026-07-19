import React, { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import ChatWidget from '../Chat/ChatWidget'

const PAGE_META = {
  '/':           { title: 'Dashboard',      subtitle: 'Overview of your institution' },
  '/students':   { title: 'All Students',   subtitle: 'Manage enrolled students' },
  '/cards':      { title: 'ID Cards',       subtitle: 'Student identity cards' },
  '/grades':     { title: 'Grade Report',   subtitle: 'Academic performance data' },
  '/attendance': { title: 'Attendance',     subtitle: 'Daily attendance tracker' },
  '/placements': { title: 'Companies',      subtitle: 'Where our students work' },
  '/settings':   { title: 'Settings',       subtitle: 'Configure portal preferences' },
}

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [addStudentOpen, setAddStudentOpen] = useState(false)
  const location = useLocation()
  const meta = PAGE_META[location.pathname] || { title: 'Portal', subtitle: '' }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0f0f1a] transition-colors duration-200">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64 flex flex-col min-h-screen">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          title={meta.title}
          subtitle={meta.subtitle}
          onAddStudent={() => setAddStudentOpen(true)}
        />
        <main className="flex-1 p-4 lg:p-6">
          <Outlet context={{ addStudentOpen, setAddStudentOpen }} />
        </main>
      </div>
      <ChatWidget />
    </div>
  )
}
