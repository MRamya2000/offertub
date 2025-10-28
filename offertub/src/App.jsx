import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useState } from 'react'
import './index.css'
import Home from './pages/home.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      <main className='bg-white flex-grow'>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
      
    </div>
    </Router>
  )
}

export default App;
