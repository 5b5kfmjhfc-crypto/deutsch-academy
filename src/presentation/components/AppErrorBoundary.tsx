import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { hasError: boolean }

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('Unexpected render error', error, info.componentStack)
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-screen" role="alert">
          <div className="brand-mark">
            <span>DA</span>
          </div>
          <h1>Something went wrong</h1>
          <p>
            The page could not be displayed. Your learning data has not been intentionally
            changed.
          </p>
          <button className="primary-button" onClick={() => window.location.reload()}>
            Reload application
          </button>
        </main>
      )
    }
    return this.props.children
  }
}
