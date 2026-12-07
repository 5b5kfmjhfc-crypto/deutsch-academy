import { ArrowRight, BookOpen, Headphones, Layers3, Target } from 'lucide-react'
import { Link } from 'react-router-dom'

const focusItems = [
  {
    icon: BookOpen,
    title: 'Structured lessons',
    text: 'Build your German step by step, from the foundations.',
  },
  {
    icon: Headphones,
    title: 'Four language skills',
    text: 'Prepare to listen, speak, read and write with confidence.',
  },
  {
    icon: Layers3,
    title: 'Connected knowledge',
    text: 'Grammar and vocabulary will connect directly to lessons.',
  },
]

export function HomePage() {
  return (
    <div className="home-page">
      <section className="welcome-section">
        <div className="eyebrow">
          <span className="eyebrow-dot" /> YOUR LEARNING JOURNEY STARTS HERE
        </div>
        <h1>
          Build your German, <span>one step at a time.</span>
        </h1>
        <p className="welcome-copy">
          A clear, structured learning space designed to take you from your first words
          toward confident, independent German.
        </p>
        <div className="hero-actions">
          <Link className="primary-button" to="/learning-path">
            Explore learning path <ArrowRight size={17} />
          </Link>
          <div className="goal-note">
            <Target size={17} />
            <span>Long-term goal: Goethe-Zertifikat B1</span>
          </div>
        </div>
      </section>

      <section className="journey-card" aria-labelledby="journey-title">
        <div className="journey-topline">
          <div>
            <div className="section-kicker">YOUR STARTING POINT</div>
            <h2 id="journey-title">German foundations</h2>
          </div>
          <span className="status-pill">Coming in the next build</span>
        </div>
        <div className="journey-track">
          <div className="track-node current">
            <span>01</span>
          </div>
          <div className="track-line" />
          <div className="track-node">
            <span>02</span>
          </div>
          <div className="track-line" />
          <div className="track-node">
            <span>03</span>
          </div>
        </div>
        <div className="track-labels">
          <span>Start</span>
          <span>Build skills</span>
          <span>Use German</span>
        </div>
        <p className="journey-footnote">
          Your learning progress will appear here once the learning modules are
          implemented.
        </p>
      </section>

      <section className="focus-section">
        <div className="section-kicker">BUILT AROUND HOW LANGUAGES ARE LEARNED</div>
        <h2>A complete learning experience</h2>
        <div className="focus-grid">
          {focusItems.map(({ icon: Icon, title, text }) => (
            <article className="focus-card" key={title}>
              <div className="focus-icon">
                <Icon size={20} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <p className="prototype-note">
        Application foundation preview · Learning content and progress tracking are not
        implemented yet.
      </p>
    </div>
  )
}
