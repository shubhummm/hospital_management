import React from 'react'
import { Card, CardMedia, CardContent, Typography, CardActions, Button } from '@mui/material'
import { Link } from 'react-router-dom'

export default function DoctorCard({ doctor }) {
  return (
    <Card className="h-100">
      <CardMedia component="img" height="140" image={doctor.image} alt={doctor.name} />
      <CardContent>
        <Typography variant="h6">{doctor.name}</Typography>
        <Typography variant="body2" color="text.secondary">{doctor.specialty} • {doctor.years} yrs • ⭐ {doctor.rating}</Typography>
        <Typography variant="body2" className="mt-2">{doctor.bio}</Typography>
      </CardContent>
      <CardActions>
        <Button size="small" component={Link} to={`/doctors/${doctor.id}`}>View</Button>
        <Button size="small" component={Link} to={`/book/${doctor.id}`}>Book</Button>
      </CardActions>
    </Card>
  )
}
