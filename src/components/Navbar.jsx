import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { AppBar, Toolbar, Typography, Button } from '@mui/material'

export default function Navbar() {
  const { appointments } = useContext(AppContext)

  return (
    <AppBar position="static" color="primary">
      <Toolbar className="container-fluid d-flex justify-content-between">
        <Typography variant="h6" component={Link} to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          Hospital Appointment System
        </Typography>
        <div>
          <Button color="inherit" component={Link} to="/">Home</Button>
          <Button color="inherit" component={Link} to="/doctors">Doctors</Button>
          <Button color="inherit" component={Link} to="/dashboard">Dashboard ({appointments.length})</Button>
        </div>
      </Toolbar>
    </AppBar>
  )
}
