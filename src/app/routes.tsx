import { Navigate, createBrowserRouter } from 'react-router-dom'
import { AppShell } from '../layout/AppShell'
import { ChapterRouteGuard } from './ChapterRouteGuard'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/capitulo/01-o-problema" replace />,
  },
  {
    path: '/capitulo/:slug',
    element: <AppShell />,
    children: [{ index: true, element: <ChapterRouteGuard /> }],
  },
  {
    path: '*',
    element: <Navigate to="/capitulo/01-o-problema" replace />,
  },
])
