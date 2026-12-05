import { Outlet, useParams } from 'react-router-dom'
import { Sidebar } from './Sidebar/Sidebar'
import { ContextPanel } from './ContextPanel/ContextPanel'
import { ContextPanelToggle } from './ContextPanel/ContextPanelToggle'
import { useContextPanel } from '../shared/context/ContextPanelContext'
import { useKeyboardNav } from '../shared/hooks/useKeyboardNav'

export function AppShell() {
  const { slug } = useParams()
  const { isOpen } = useContextPanel()
  useKeyboardNav(slug)

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bg-base">
      <Sidebar />
      <div className="relative flex-1 overflow-hidden">
        {!isOpen && (
          <div className="absolute right-5 top-5 z-10">
            <ContextPanelToggle />
          </div>
        )}
        <Outlet />
      </div>
      <ContextPanel />
    </div>
  )
}
