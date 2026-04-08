import Link from 'next/link'
import { logout } from '@/actions/auth'

export default function Sidebar() {
  return (
    <div className="bg-gray-800 text-white w-64 min-h-screen p-4">
      <h2 className="text-xl font-bold mb-4">Dashboard</h2>
      <nav>
        <ul>
          <li className="mb-2">
            <Link href="/dashboard" className="block py-2 px-4 rounded hover:bg-gray-700">
              Home
            </Link>
          </li>
          <li className="mb-2">
            <Link href="/dashboard/employees" className="block py-2 px-4 rounded hover:bg-gray-700">
              Employees
            </Link>
          </li>
          <li className="mb-2">
            <Link href="/dashboard/licenses" className="block py-2 px-4 rounded hover:bg-gray-700">
              Licenses
            </Link>
          </li>
          <li className="mb-2">
            <Link href="/dashboard/documents" className="block py-2 px-4 rounded hover:bg-gray-700">
              Documents
            </Link>
          </li>
          <li className="mb-2">
            <form action={logout}>
              <button type="submit" className="block w-full text-left py-2 px-4 rounded hover:bg-gray-700">
                Logout
              </button>
            </form>
          </li>
        </ul>
      </nav>
    </div>
  )
}