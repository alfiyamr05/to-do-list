import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { signOut } from '@/app/(auth)/actions'
import AddTaskForm from '@/components/AddTaskForm'
import TaskList from '@/components/TaskList'

export default async function TodoPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: tasks } = await supabase
    .from('tasks')
    .select('id, title, is_complete')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-navy leading-tight">My Tasks</h1>
            <div className="h-0.5 w-10 bg-accent mt-1 rounded" />
          </div>
          <form action={signOut}>
            <button
              type="submit"
              className="text-sm text-muted hover:text-navy transition-colors"
            >
              Sign out
            </button>
          </form>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 py-8">
        <AddTaskForm />
        <TaskList tasks={tasks ?? []} />
      </main>
    </div>
  )
}
