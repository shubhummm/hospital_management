import React, { useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { Card, CardMedia, CardContent, Typography, Button } from '@mui/material'

export default function DoctorDetails(){
  const { id } = useParams()
  const { doctors } = useContext(AppContext)
  const doctor = doctors.find((d) => d.id === id)
  if (!doctor) return <div className="container-fluid py-4">Doctor not found</div>

  return (
    <main className="container-fluid py-4">
      <div className="row">
        <div className="col-md-8">
          <Card>
            <CardMedia component="img" height="240" image={doctor.image} alt={doctor.name} />
            <CardContent>
              <Typography variant="h5">{doctor.name}</Typography>
              <Typography color="textSecondary">{doctor.specialty} • {doctor.years} yrs • ⭐ {doctor.rating}</Typography>
              <Typography className="mt-3">{doctor.bio}</Typography>
            </CardContent>
          </Card>

          <section className="mt-4">
            <h5>Availability</h5>
            {doctor.availability.map((a) => (
              <div key={a.date} className="mb-2">
                <div className="d-flex align-items-center justify-content-between bg-light p-2">
                  <strong>{a.date}</strong>
                </div>
                <div className="d-flex gap-2 mt-2">
                  {a.slots.map((s) => (
                    <Button key={s} variant="outlined" component={Link} to={`/book/${doctor.id}?date=${a.date}&time=${s}`}>{s}</Button>
                  ))}
                </div>
              </div>
            ))}
          </section>
        </div>
        <aside className="col-md-4">
          <div className="card p-3">
            <h6>Quick Actions</h6>
            <Button component={Link} to={`/book/${doctor.id}`} variant="contained" color="primary">Book an appointment</Button>
          </div>
        </aside>
      </div>
    </main>
  )
}
