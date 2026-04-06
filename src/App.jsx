import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [role, setRole] = useState('viewer')

  return (
    <div className="min-h-screen bg-special-main-bg lg:flex">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <Header role={role} onRoleChange={setRole} />
        <Dashboard role={role} />
      </div>
    </div>
  )
}

export default App
