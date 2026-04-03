'use client'

import { toggleTask, deleteTask } from '@/app/(app)/actions'

type Task = {
  id: string
  title: string
  is_complete: boolean
}

export default function TaskItem({ task }: { task: Task }) {
  return (
    <li className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm border border-gray-100 group">
      <input
        type="checkbox"
        checked={task.is_complete}
        onChange={() => toggleTask(task.id, !task.is_complete)}
        className="w-4 h-4 accent-primary cursor-pointer flex-shrink-0"
      />
      <span
        className={`flex-1 text-sm ${
          task.is_complete ? 'line-through text-muted' : 'text-gray-800'
        }`}
      >
        {task.title}
      </span>
      <button
        onClick={() => deleteTask(task.id)}
        aria-label="Delete task"
        className="text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </li>
  )
}
