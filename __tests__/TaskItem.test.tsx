import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import TaskItem from '@/components/TaskItem'

vi.mock('@/app/(app)/actions', () => ({
  toggleTask: vi.fn().mockResolvedValue(undefined),
  deleteTask: vi.fn().mockResolvedValue(undefined),
}))

const task = { id: '1', title: 'Write tests', is_complete: false }
const completedTask = { id: '2', title: 'Done task', is_complete: true }

describe('TaskItem', () => {
  it('renders the task title', () => {
    render(<TaskItem task={task} />)
    expect(screen.getByText('Write tests')).toBeInTheDocument()
  })

  it('checkbox is unchecked for incomplete task', () => {
    render(<TaskItem task={task} />)
    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('checkbox is checked for complete task', () => {
    render(<TaskItem task={completedTask} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('completed task title has line-through style', () => {
    render(<TaskItem task={completedTask} />)
    expect(screen.getByText('Done task')).toHaveClass('line-through')
  })

  it('delete button is present', () => {
    render(<TaskItem task={task} />)
    expect(screen.getByRole('button', { name: /delete task/i })).toBeInTheDocument()
  })

  it('calls toggleTask when checkbox is clicked', async () => {
    const { toggleTask } = await import('@/app/(app)/actions')
    const user = userEvent.setup()
    render(<TaskItem task={task} />)
    await user.click(screen.getByRole('checkbox'))
    expect(toggleTask).toHaveBeenCalledWith('1', true)
  })

  it('calls deleteTask when delete button is clicked', async () => {
    const { deleteTask } = await import('@/app/(app)/actions')
    const user = userEvent.setup()
    render(<TaskItem task={task} />)
    await user.click(screen.getByRole('button', { name: /delete task/i }))
    expect(deleteTask).toHaveBeenCalledWith('1')
  })
})
