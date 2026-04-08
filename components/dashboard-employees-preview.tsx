'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabaseClient'

type Employee = {
  id: string
  name: string | null
  lastname: string | null
  dni: string | null
  position: string | null
  department: string | null
  status: string | null
}

export default function DashboardEmployeesPreview() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const supabase = createClient()

    async function loadEmployees() {
      const { data, error } = await supabase.from('employees').select('*')

      if (error) {
        console.error('Error loading employees:', error)
        setError(error.message)
        setIsLoading(false)
        return
      }

      console.log('Employees:', data)
      setEmployees((data ?? []) as Employee[])
      setIsLoading(false)
    }

    void loadEmployees()
  }, [])

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-600">
          Se hizo una lectura de la tabla <code>employees</code> al cargar la página.
        </p>
      </div>

      {isLoading ? <p className="text-sm text-gray-500">Cargando empleados...</p> : null}

      {error ? (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
      ) : null}

      {!isLoading && !error ? (
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-700">
            Empleados encontrados: <span className="font-semibold">{employees.length}</span>
          </p>
          <p className="mt-2 text-xs text-gray-500">
            Revisá la consola del navegador para ver el resultado completo del SELECT.
          </p>
        </div>
      ) : null}
    </section>
  )
}

