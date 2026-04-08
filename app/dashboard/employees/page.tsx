import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from '@/actions/employees'

type Employee = {
  id: string
  name: string
  lastname: string
  dni: string
  position: string
  department: string
  status: string
}

export default async function EmployeesPage() {
  const employees = (await getEmployees()) as Employee[]

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Employees</h1>
      <form action={createEmployee} className="mb-4 space-x-2">
        <input name="name" placeholder="Name" required className="border p-2" />
        <input name="lastname" placeholder="Lastname" required className="border p-2" />
        <input name="dni" placeholder="DNI" required className="border p-2" />
        <input name="position" placeholder="Position" required className="border p-2" />
        <input name="department" placeholder="Department" required className="border p-2" />
        <button type="submit" className="bg-blue-500 text-white p-2">Add Employee</button>
      </form>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">Name</th>
            <th className="border border-gray-300 p-2">Lastname</th>
            <th className="border border-gray-300 p-2">DNI</th>
            <th className="border border-gray-300 p-2">Position</th>
            <th className="border border-gray-300 p-2">Department</th>
            <th className="border border-gray-300 p-2">Status</th>
            <th className="border border-gray-300 p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td className="border border-gray-300 p-2">{employee.name}</td>
              <td className="border border-gray-300 p-2">{employee.lastname}</td>
              <td className="border border-gray-300 p-2">{employee.dni}</td>
              <td className="border border-gray-300 p-2">{employee.position}</td>
              <td className="border border-gray-300 p-2">{employee.department}</td>
              <td className="border border-gray-300 p-2">{employee.status}</td>
              <td className="border border-gray-300 p-2">
                <form action={updateEmployee.bind(null, employee.id)} className="inline-block mr-2">
                  <input name="name" defaultValue={employee.name} className="border p-1 mr-1 w-20" />
                  <input name="lastname" defaultValue={employee.lastname} className="border p-1 mr-1 w-20" />
                  <input name="dni" defaultValue={employee.dni} className="border p-1 mr-1 w-20" />
                  <input name="position" defaultValue={employee.position} className="border p-1 mr-1 w-20" />
                  <input name="department" defaultValue={employee.department} className="border p-1 mr-1 w-20" />
                  <select name="status" defaultValue={employee.status} className="border p-1 mr-1">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                  <button type="submit" className="bg-yellow-500 text-white p-1">Update</button>
                </form>
                <form action={deleteEmployee.bind(null, employee.id)} className="inline-block">
                  <button type="submit" className="bg-red-500 text-white p-1">Delete</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
