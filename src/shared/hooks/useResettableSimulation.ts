import { useEffect } from 'react'
import { useSimulationReset } from '../context/SimulationResetContext'

/** Registra a função de reset da simulação ativa para o atalho global "R". */
export function useResettableSimulation(onReset: () => void) {
  const { registerResetHandler } = useSimulationReset()

  useEffect(() => {
    return registerResetHandler(onReset)
  }, [registerResetHandler, onReset])
}
