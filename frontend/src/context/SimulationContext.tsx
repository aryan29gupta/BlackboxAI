import { createContext, useContext, useState, type ReactNode } from 'react'
import {
  BASE_INCIDENTS,
  HEALTHY_SERVICES,
  HEALTHY_TELEMETRY,
  INCIDENT_SERVICES,
  INCIDENT_TELEMETRY,
  type IncidentItem,
  type ServiceItem,
  type TelemetryPoint,
} from '../data/mock'

interface SimulationContextValue {
  simulationActive: boolean
  recovered: boolean
  services: ServiceItem[]
  telemetry: TelemetryPoint[]
  incidents: IncidentItem[]
  startSimulation: () => void
  resetSimulation: () => void
  approveRecovery: (incidentId: string) => void
}

const SimulationContext = createContext<SimulationContextValue | null>(null)

export function SimulationProvider({ children }: { children: ReactNode }) {
  const [simulationActive, setSimulationActive] = useState(false)
  const [recovered, setRecovered] = useState(false)
  const [incidents, setIncidents] = useState<IncidentItem[]>(() =>
    BASE_INCIDENTS.map((inc) =>
      inc.id === 'INC-1042' ? { ...inc, status: 'resolved' } : inc
    )
  )

  const startSimulation = () => {
    setSimulationActive(true)
    setRecovered(false)
    setIncidents((prev) =>
      prev.map((inc) =>
        inc.id === 'INC-1042' ? { ...inc, status: 'investigating' } : inc
      )
    )
  }

  const resetSimulation = () => {
    setSimulationActive(false)
    setRecovered(false)
    setIncidents((prev) =>
      prev.map((inc) =>
        inc.id === 'INC-1042' ? { ...inc, status: 'resolved' } : inc
      )
    )
  }

  const approveRecovery = (incidentId: string) => {
    setRecovered(true)
    setSimulationActive(false)
    setIncidents((prev) =>
      prev.map((inc) =>
        inc.id === incidentId ? { ...inc, status: 'resolved' } : inc
      )
    )
  }

  const services = simulationActive ? INCIDENT_SERVICES : HEALTHY_SERVICES
  const telemetry = simulationActive ? INCIDENT_TELEMETRY : HEALTHY_TELEMETRY

  return (
    <SimulationContext.Provider
      value={{
        simulationActive,
        recovered,
        services,
        telemetry,
        incidents,
        startSimulation,
        resetSimulation,
        approveRecovery,
      }}
    >
      {children}
    </SimulationContext.Provider>
  )
}

export function useSimulation() {
  const ctx = useContext(SimulationContext)
  if (!ctx) {
    throw new Error('useSimulation must be used within a SimulationProvider')
  }
  return ctx
}
