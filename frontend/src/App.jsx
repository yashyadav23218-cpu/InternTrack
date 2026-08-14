import { useEffect, useState } from 'react'
import StatCard from './components/StatCard'
import ApplicationForm from './components/ApplicationForm'
import './App.css'

function App() {
  const [applications, setApplications] = useState(() => {
    const savedApplications = localStorage.getItem('internships')

    return savedApplications
      ? JSON.parse(savedApplications)
      : []
  })

  useEffect(() => {
    localStorage.setItem(
      'internships',
      JSON.stringify(applications)
    )
  }, [applications])

  const addApplication = (application) => {
    setApplications([...applications, application])
  }

  const deleteApplication = (indexToDelete) => {
    setApplications(
      applications.filter(
        (_, index) => index !== indexToDelete
      )
    )
  }

  return (
    <div className="app-container">

      <header className="header">
        <h1>🚀 InternTrack</h1>
        <p>Track your internship journey in one place.</p>
      </header>

      <section className="stats">

        <StatCard
          number={applications.length}
          label="Applied"
        />

        <StatCard
          number={
            applications.filter(
              (application) => application.status === 'Interview'
            ).length
          }
          label="Interview"
        />

        <StatCard
          number={
            applications.filter(
              (application) => application.status === 'Selected'
            ).length
          }
          label="Selected"
        />

      </section>

      <section className="form-section">
        <ApplicationForm onAddApplication={addApplication} />
      </section>

      <section className="applications-section">

        <h2>My Applications</h2>

        {applications.length === 0 ? (
          <p>No applications added yet.</p>
        ) : (

          applications.map((application, index) => (

            <div
              className="application-card"
              key={index}
            >

              <div className="application-top">

                <h3>{application.company}</h3>

                <span className="status">
                  {application.status}
                </span>

              </div>

              <p>{application.role}</p>

              <p>📍 {application.location}</p>

              <button
                onClick={() => deleteApplication(index)}
              >
                🗑 Delete
              </button>

            </div>

          ))

        )}

      </section>

    </div>
  )
}

export default App