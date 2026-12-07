import { useEffect, useState } from 'react'
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from './api'

const emptyForm = { name: '', email: '', department: '', salary: '' }

export default function App() {
  const [employees, setEmployees] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function loadEmployees(term = search) {
    try {
      const response = await getEmployees(term)
      setEmployees(response.data)
      setError('')
    } catch {
      setError('Could not connect to the backend. Check that Spring Boot and MySQL are running.')
    }
  }

  useEffect(() => { loadEmployees('') }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm(previous => ({ ...previous, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setError('')
    const payload = { ...form, salary: Number(form.salary) }
    try {
      if (editingId) {
        await updateEmployee(editingId, payload)
        setMessage('Employee updated successfully.')
      } else {
        await createEmployee(payload)
        setMessage('Employee added successfully.')
      }
      setForm(emptyForm)
      setEditingId(null)
      await loadEmployees()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save employee. Check the details and try again.')
    }
  }

  function startEdit(employee) {
    setEditingId(employee.id)
    setForm({ name: employee.name, email: employee.email, department: employee.department, salary: String(employee.salary) })
    setMessage('')
    setError('')
  }

  async function removeEmployee(id) {
    if (!window.confirm('Delete this employee?')) return
    try {
      await deleteEmployee(id)
      setMessage('Employee deleted successfully.')
      await loadEmployees()
    } catch {
      setError('Unable to delete employee.')
    }
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(emptyForm)
  }

  return (
    <main className="container">
      <header>
        <p className="eyebrow">EMPLOYEE PORTAL</p>
        <h1>Employee Management System</h1>
        <p className="subtitle">Add, view, update, search and remove employee records.</p>
      </header>

      <section className="panel">
        <h2>{editingId ? 'Update employee' : 'Add employee'}</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>Full name<input name="name" value={form.name} onChange={handleChange} required placeholder="e.g. Ravi Kumar" /></label>
          <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="ravi@example.com" /></label>
          <label>Department<input name="department" value={form.department} onChange={handleChange} required placeholder="e.g. IT" /></label>
          <label>Salary<input name="salary" type="number" min="0" step="0.01" value={form.salary} onChange={handleChange} required placeholder="35000" /></label>
          <div className="actions full">
            <button type="submit">{editingId ? 'Save changes' : 'Add employee'}</button>
            {editingId && <button type="button" className="secondary" onClick={cancelEdit}>Cancel</button>}
          </div>
        </form>
        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
      </section>

      <section className="panel">
        <div className="list-heading">
          <div><h2>Employees</h2><p className="subtitle">{employees.length} record(s)</p></div>
          <div className="search">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or email" />
            <button onClick={() => loadEmployees(search)}>Search</button>
            <button className="secondary" onClick={() => { setSearch(''); loadEmployees('') }}>Clear</button>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Department</th><th>Salary</th><th>Actions</th></tr></thead>
            <tbody>
              {employees.map(employee => (
                <tr key={employee.id}>
                  <td>{employee.id}</td><td>{employee.name}</td><td>{employee.email}</td>
                  <td>{employee.department}</td><td>{Number(employee.salary).toLocaleString()}</td>
                  <td className="row-actions">
                    <button className="small secondary" onClick={() => startEdit(employee)}>Edit</button>
                    <button className="small danger" onClick={() => removeEmployee(employee.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {employees.length === 0 && <tr><td colSpan="6" className="empty">No employees found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
      <footer>Practice project · React + Spring Boot + MySQL</footer>
    </main>
  )
}