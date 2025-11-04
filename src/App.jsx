import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useState } from 'react'
import './index.css'
// import Home from './pages/home.jsx';
import Sidebar from './components/layouts/sidebar.jsx';
import Dashboard from './pages/dashboard.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <div className="flex h-screen overflow-hidden m-0">
        <Sidebar />
        <main className='flex-1 overflow-auto'>
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App;
