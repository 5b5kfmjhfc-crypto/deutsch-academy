import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Card } from './Card'

afterEach(() => {
  cleanup()
})

describe('Card', () => {
  it('renders its children correctly', () => {
    render(<Card>Card content</Card>)

    expect(screen.getByText('Card content')).toBeInTheDocument()
  })

  it('uses the default variant', () => {
    const { container } = render(<Card>Default card</Card>)

    expect(container.firstChild).toHaveClass('ui-card')
    expect(container.firstChild).not.toHaveClass('ui-card--default')
  })

  it('applies the interactive variant', () => {
    const { container } = render(<Card variant="interactive">Interactive card</Card>)

    expect(container.firstChild).toHaveClass('ui-card', 'ui-card--interactive')
  })

  it('applies the lesson variant', () => {
    const { container } = render(<Card variant="lesson">Lesson card</Card>)

    expect(container.firstChild).toHaveClass('ui-card--lesson')
  })

  it('applies the statistic variant', () => {
    const { container } = render(<Card variant="statistic">Statistic card</Card>)

    expect(container.firstChild).toHaveClass('ui-card--statistic')
  })

  it('supports a custom className', () => {
    const { container } = render(<Card className="custom-card">Custom card</Card>)

    expect(container.firstChild).toHaveClass('ui-card', 'custom-card')
  })

  it('forwards HTML attributes', () => {
    render(
      <Card data-testid="test-card" aria-label="Learning card">
        Learning card
      </Card>,
    )

    expect(screen.getByTestId('test-card')).toHaveAttribute('aria-label', 'Learning card')
  })

  it('renders nested children', () => {
    render(
      <Card>
        <h2>German foundations</h2>
        <p>Start learning German.</p>
      </Card>,
    )

    expect(
      screen.getByRole('heading', { name: 'German foundations' }),
    ).toBeInTheDocument()

    expect(screen.getByText('Start learning German.')).toBeInTheDocument()
  })
})
