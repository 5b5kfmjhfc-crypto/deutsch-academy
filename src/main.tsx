import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from '@/app/App'
import { AppErrorBoundary } from '@/presentation/components/AppErrorBoundary'
import '@/presentation/styles/tokens.css'
import '@/presentation/styles/global.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>,
)
