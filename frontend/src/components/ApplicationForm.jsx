import { useState } from 'react'

function ApplicationForm({ onAddApplication }) {
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [location, setLocation] = useState('')
  const [status, setStatus] = useState('Applied')

  const handleSubmit = (e) => {
    e.preventDefault()

    const application = {
      company,
      role,
      location,
      status
    }

    onAddApplication(application)

    setCompany('')
    setRole('')
    setLocation('')
    setStatus('Applied')
  }

  return (
    <form className="application-form" onSubmit={handleSubmit}>
      <h2>Add Internship</h2>

      <input
        type="text"
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <input
        type="text"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Selected">Selected</option>
        <option value="Rejected">Rejected</option>
      </select>

      <button type="submit">Add Application</button>
    </form>
  )
}

export default ApplicationForm