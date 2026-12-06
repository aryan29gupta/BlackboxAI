import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { SimulationProvider } from './context/SimulationContext'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Monitoring from './pages/Monitoring'
import Incidents from './pages/Incidents'
import Investigation from './pages/Investigation'

export default function App() {
  return (
    <SimulationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/monitoring" element={<Monitoring />} />
          <Route path="/incidents" element={<Incidents />} />
          <Route path="/incidents/:id" element={<Investigation />} />
        </Routes>
      </BrowserRouter>
    </SimulationProvider>
  )
}
