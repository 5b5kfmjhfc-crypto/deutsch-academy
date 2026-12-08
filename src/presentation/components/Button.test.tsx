import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Button } from './Button'

afterEach(() => {
  cleanup()
})

describe('Button', () => {
  it('renders its children correctly', () => {
    render(<Button>Save changes</Button>)

    expect(screen.getByRole('button', { name: /save changes/i })).toBeInTheDocument()
  })

  it('applies the correct variant and size classes', () => {
    render(
      <Button variant="secondary" size="large">
        Continue
      </Button>,
    )

    const button = screen.getByRole('button', { name: /continue/i })

    expect(button).toHaveClass('ui-button')
    expect(button).toHaveClass('ui-button--secondary')
    expect(button).toHaveClass('ui-button--large')
  })

  it('supports custom className', () => {
    render(<Button className="custom-class">Custom</Button>)

    expect(screen.getByRole('button')).toHaveClass('custom-class')
  })

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Submit</Button>)

    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('is disabled and shows loading state when loading is true', () => {
    render(<Button loading>Saving</Button>)

    const button = screen.getByRole('button', { name: /saving/i })

    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(button).toHaveClass('ui-button--loading')
    expect(button.querySelector('.ui-button__spinner')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn()

    render(<Button onClick={handleClick}>Click me</Button>)

    fireEvent.click(screen.getByRole('button', { name: /click me/i }))

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('does not call onClick when disabled', () => {
    const handleClick = vi.fn()

    render(
      <Button disabled onClick={handleClick}>
        Disabled
      </Button>,
    )

    fireEvent.click(screen.getByRole('button', { name: /disabled/i }))

    expect(handleClick).not.toHaveBeenCalled()
  })

  it('uses button type by default', () => {
    render(<Button>Default type</Button>)

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })

  it('supports a custom button type', () => {
    render(<Button type="submit">Submit form</Button>)

    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit')
  })
})
