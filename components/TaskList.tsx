import TaskItem from './TaskItem'

type Task = {
  id: string
  title: string
  is_complete: boolean
}

export default function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return (
      <p className="text-center text-muted text-sm py-12">
        No tasks yet. Add one above.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  )
}
