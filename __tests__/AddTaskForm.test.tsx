import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import AddTaskForm from '@/components/AddTaskForm'

// mock the server action
vi.mock('@/app/(app)/actions', () => ({
  createTask: vi.fn().mockResolvedValue(undefined),
}))

describe('AddTaskForm', () => {
  it('renders the input and add button', () => {
    render(<AddTaskForm />)
    expect(screen.getByPlaceholderText('Add a new task...')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument()
  })

  it('clears the input after submission', async () => {
    const user = userEvent.setup()
    render(<AddTaskForm />)
    const input = screen.getByPlaceholderText('Add a new task...')
    await user.type(input, 'Buy milk')
    expect(input).toHaveValue('Buy milk')
    await user.click(screen.getByRole('button', { name: /add/i }))
    // form resets after action resolves
    expect(input).toHaveValue('')
  })
})
