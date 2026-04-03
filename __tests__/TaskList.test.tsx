import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import TaskList from '@/components/TaskList'

vi.mock('@/app/(app)/actions', () => ({
  toggleTask: vi.fn(),
  deleteTask: vi.fn(),
}))

const tasks = [
  { id: '1', title: 'First task', is_complete: false },
  { id: '2', title: 'Second task', is_complete: true },
]

describe('TaskList', () => {
  it('renders all tasks', () => {
    render(<TaskList tasks={tasks} />)
    expect(screen.getByText('First task')).toBeInTheDocument()
    expect(screen.getByText('Second task')).toBeInTheDocument()
  })

  it('shows empty state when there are no tasks', () => {
    render(<TaskList tasks={[]} />)
    expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument()
  })

  it('renders the correct number of task items', () => {
    render(<TaskList tasks={tasks} />)
    expect(screen.getAllByRole('checkbox')).toHaveLength(2)
  })
})
