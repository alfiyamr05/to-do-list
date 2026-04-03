'use client'

import { useRef } from 'react'
import { createTask } from '@/app/(app)/actions'

export default function AddTaskForm() {
  const ref = useRef<HTMLFormElement>(null)

  async function handleSubmit(formData: FormData) {
    await createTask(formData)
    ref.current?.reset()
  }

  return (
    <form ref={ref} action={handleSubmit} className="flex gap-2 mb-8">
      <input
        name="title"
        type="text"
        required
        placeholder="Add a new task..."
        className="flex-1 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
      />
      <button
        type="submit"
        className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg px-5 py-2.5 text-sm transition-colors"
      >
        Add
      </button>
    </form>
  )
}
