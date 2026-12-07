import { createBrowserRouter } from 'react-router-dom'
import { AppShell } from '@/presentation/layouts/AppShell'
import { HomePage } from '@/presentation/pages/HomePage'
import { PlaceholderPage } from '@/presentation/pages/PlaceholderPage'

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/learning-path', element: <PlaceholderPage title="Learning Path" /> },
      { path: '/vocabulary', element: <PlaceholderPage title="Vocabulary" /> },
      { path: '/progress', element: <PlaceholderPage title="Progress" /> },
      { path: '/profile', element: <PlaceholderPage title="Profile" /> },
    ],
  },
])
