import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Sidebar from '../components/Sidebar'

export default function DashboardLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="container dashboard-layout" style={{ flex: 1, width: '100%' }}>
        <Sidebar />
        <main>{children}</main>
      </div>
      <Footer />
    </div>
  )
}
