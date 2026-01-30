import React, { useContext, useEffect } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { TextField, Button, Box, Typography, MenuItem } from '@mui/material'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const schema = yup.object({
  patientName: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  date: yup.string().required('Date is required'),
  time: yup.string().required('Time is required')
}).required()

export default function Booking(){
  const { id } = useParams()
  const [search] = useSearchParams()
  const { doctors, addAppointment } = useContext(AppContext)
  const doctor = doctors.find((d) => d.id === id)
  const nav = useNavigate()

  const { control, handleSubmit, setValue } = useForm({ resolver: yupResolver(schema) })

  useEffect(()=>{
    if (doctor) {
      const initialDate = search.get('date') || doctor.availability?.[0]?.date || ''
      const initialTime = search.get('time') || doctor.availability?.[0]?.slots?.[0] || ''
      setValue('date', initialDate)
      setValue('time', initialTime)
    }
  },[doctor])
  useEffect(()=>{
    // pick first available if none selected
    if (!date && doctor && doctor.availability && doctor.availability[0]){
      setDate(doctor.availability[0].date)
      setTime(doctor.availability[0].slots[0])
    }
  },[doctor])


  function validate(){
    const err = {}
    if (!patientName) err.patientName = 'Name is required'
    if (!email || !email.includes('@')) err.email = 'Valid email is required'
    if (!date) err.date = 'Pick a date'
    if (!time) err.time = 'Pick a time'
    setErrors(err)
    return Object.keys(err).length === 0
  }

  function submit(e){
    e.preventDefault()
    if (!validate()) return
    addAppointment({ doctorId: doctor.id, date, time, patient: { name: patientName, email } })
    nav('/dashboard', { replace: true })
  }

  if (!doctor) return <div className="container-fluid py-4">Doctor not found</div>

  return (
    <main className="container-fluid py-4">
      <div className="row">
        <div className="col-md-6">
          <Box component="form" onSubmit={submit} className="p-3 border rounded">
            <Typography variant="h6">Booking for {doctor.name}</Typography>
            <TextField label="Patient name" value={patientName} onChange={(e)=>setPatientName(e.target.value)} fullWidth margin="normal" helperText={errors.patientName} error={!!errors.patientName} />
            <TextField label="Email" value={email} onChange={(e)=>setEmail(e.target.value)} fullWidth margin="normal" helperText={errors.email} error={!!errors.email} />

            <div className="d-flex gap-2 align-items-center mt-2">
              <TextField label="Date" type="date" value={date} onChange={(e)=>setDate(e.target.value)} InputLabelProps={{ shrink: true }} />
              <TextField label="Time" select value={time} onChange={(e)=>setTime(e.target.value)} helperText={errors.time} error={!!errors.time} style={{minWidth:140}}>
                {doctor.availability.flatMap(a => a.slots.map(s => ({date:a.date, time:s}))).map((s)=> (
                  <MenuItem value={s.time} key={`${s.date}-${s.time}`}>{s.date} {s.time}</MenuItem>
                ))}
              </TextField>
            </div>

            <div className="mt-3">
              <Button type="submit" variant="contained" color="primary">Confirm Appointment</Button>
            </div>
          </Box>
        </div>

        <aside className="col-md-6">
          <div className="card p-3">
            <h6>Doctor details</h6>
            <p><strong>{doctor.name}</strong></p>
            <p>{doctor.specialty} • ⭐{doctor.rating}</p>
            <p>{doctor.bio}</p>
          </div>
        </aside>
      </div>
    </main>
  )
}
