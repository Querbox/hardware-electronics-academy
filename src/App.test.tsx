import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('academy dashboard', () => {
  it('shows the welcome message and main learning areas', () => {
    render(<App />)
    expect(screen.getByText(/Bereit, etwas zu bauen\?/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Academy/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Virtual Lab/i })).toBeInTheDocument()
  })
})