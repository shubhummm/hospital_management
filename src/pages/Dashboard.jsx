import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { Button } from '@mui/material'

export default function Dashboard(){
  const { appointments, cancelAppointment } = useContext(AppContext)

  return (
    <main className="container-fluid py-4">
      <h4>Your appointments</h4>
      {appointments.length === 0 && <p>No appointments yet — browse doctors to book one.</p>}
      <div className="list-group">
        {appointments.map(a => (
          <div key={a.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{a.doctorName}</strong> — {a.date} at {a.time}
              <div className="small">Patient: {a.patient.name} • {a.patient.email}</div>
            </div>
            <div>
              <Button variant="outlined" color="error" onClick={() => cancelAppointment(a.id)}>Cancel</Button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
