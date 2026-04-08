import { redirect } from 'next/navigation'
import LoginForm from '@/components/login-form'
import { createClient } from '@/lib/supabase-server'

export default async function LoginPage() {
  const supabase = await createClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (session) {
    redirect('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h1 className="text-center text-3xl font-bold text-gray-900">
            Iniciar sesión
          </h1>
          <p className="mt-2 text-center text-sm text-gray-600">
            Accedé al panel de gestión de empleados
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
