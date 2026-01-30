import React from 'react'
import { Link } from 'react-router-dom'
import { Container, Box, Typography, Button } from '@mui/material'

export default function Home(){
  return (
    <main className="container-fluid py-4">
      <Box className="text-center py-5">
        <Typography variant="h3" component="h1" gutterBottom>
          Hospital Appointment Booking System
        </Typography>
        <Button variant="contained" color="primary" component={Link} to="/doctors">Browse Doctors</Button>
      </Box>

      <section className="row mt-4">
        <article className="col-md-4">
          <h5>Search & Filter</h5>
          <p>Find doctors by specialty and availability using client-side filters and live UI updates.</p>
        </article>
        <article className="col-md-4">
          <h5>SPA Navigation</h5>
          <p>Navigate between modules without full page reloads using client-side routing.</p>
        </article>
        <article className="col-md-4">
          <h5>Booking Flow</h5>
          <p>Pick a time slot, confirm details, and see your appointment in the dashboard (stored locally).</p>
        </article>
      </section>
    </main>
  )
}
