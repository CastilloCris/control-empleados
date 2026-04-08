import { redirect } from 'next/navigation'
import DashboardEmployeesPreview from '@/components/dashboard-employees-preview'
import { createClient } from '@/lib/supabase-server'

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    redirect('/login')
  }

  return (
    <DashboardEmployeesPreview />
  )
}
