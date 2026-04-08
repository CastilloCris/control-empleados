'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase-server'

export async function getEmployees() {
  const supabase = await createClient()

  const { data: user } = await supabase.auth.getUser()

  if (!user.user) return []

  const { data: userData } = await supabase
    .from('users')
    .select('organization_id')
    .eq('id', user.user.id)
    .single()

  if (!userData) return []

  const { data } = await supabase
    .from('employees')
    .select('*')
    .eq('organization_id', userData.organization_id)

  return data || []
}

export async function createEmployee(formData: FormData) {
  const supabase = await createClient()

  const { data: user } = await supabase.auth.getUser()

  if (!user.user) return

  const { data: userData } = await supabase
    .from('users')
    .select('organization_id')
    .eq('id', user.user.id)
    .single()

  if (!userData) return

  const data = {
    organization_id: userData.organization_id,
    name: formData.get('name') as string,
    lastname: formData.get('lastname') as string,
    dni: formData.get('dni') as string,
    position: formData.get('position') as string,
    department: formData.get('department') as string,
    status: 'active',
  }

  await supabase.from('employees').insert(data)

  revalidatePath('/dashboard/employees')
}

export async function updateEmployee(id: string, formData: FormData) {
  const supabase = await createClient()

  const data = {
    name: formData.get('name') as string,
    lastname: formData.get('lastname') as string,
    dni: formData.get('dni') as string,
    position: formData.get('position') as string,
    department: formData.get('department') as string,
    status: formData.get('status') as string,
    updated_at: new Date().toISOString(),
  }

  await supabase.from('employees').update(data).eq('id', id)

  revalidatePath('/dashboard/employees')
}

export async function deleteEmployee(id: string) {
  const supabase = await createClient()

  await supabase.from('employees').delete().eq('id', id)

  revalidatePath('/dashboard/employees')
}