import { RouterProvider } from 'react-router-dom'
import { router } from './app/routes'
import { ProgressProvider } from './shared/context/ProgressContext'
import { ContextPanelProvider } from './shared/context/ContextPanelContext'
import { SimulationResetProvider } from './shared/context/SimulationResetContext'

function App() {
  return (
    <ProgressProvider>
      <SimulationResetProvider>
        <ContextPanelProvider>
          <RouterProvider router={router} />
        </ContextPanelProvider>
      </SimulationResetProvider>
    </ProgressProvider>
  )
}

export default App
