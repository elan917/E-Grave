import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Landing from './pages/Landing'
import Cemetery from './pages/Cemetery'
import Home from './pages/Home'
import Create from './pages/Create'
import Room from './pages/Room'
import Universe from './pages/Universe'
import About from './pages/About'

function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/cemetery" element={<Cemetery />} />
          <Route path="/home" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/room" element={<Room />} />
          <Route path="/universe" element={<Universe />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
