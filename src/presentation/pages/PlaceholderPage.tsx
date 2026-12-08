import { Construction } from 'lucide-react'

export function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="placeholder-page">
      <div className="placeholder-icon" aria-hidden="true">
        <Construction size={24} />
      </div>
      <div className="section-kicker">FOUNDATION PREVIEW</div>
      <h1>{title}</h1>
      <p>
        This area is part of the approved application structure. Its learning
        functionality will be implemented in a later batch.
      </p>
      <span className="status-pill">Not implemented yet</span>
    </section>
  )
}
