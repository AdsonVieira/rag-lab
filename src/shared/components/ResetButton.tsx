import { RotateCcw } from 'lucide-react'
import { Button } from './Button'

export function ResetButton({ onClick, label = 'Reiniciar simulação' }: { onClick: () => void; label?: string }) {
  return (
    <Button variant="ghost" icon={<RotateCcw size={15} />} onClick={onClick} title="Atalho: R">
      {label}
    </Button>
  )
}
