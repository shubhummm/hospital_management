import React, { useContext, useMemo, useState } from 'react'
import { AppContext } from '../context/AppContext'
import DoctorCard from '../components/DoctorCard'
import { TextField, MenuItem } from '@mui/material'

export default function Doctors(){
  const { doctors, specialties } = useContext(AppContext)
  const [q, setQ] = useState('')
  const [spec, setSpec] = useState('')

  const filtered = useMemo(() => {
    return doctors.filter((d) => {
      return (
        (!spec || d.specialty === spec) &&
        (d.name.toLowerCase().includes(q.toLowerCase()) || d.specialty.toLowerCase().includes(q.toLowerCase()))
      )
    })
  }, [doctors, q, spec])

  return (
    <main className="container-fluid py-4">
      <div className="d-flex gap-2 mb-3">
        <TextField label="Search doctors" value={q} onChange={(e) => setQ(e.target.value)} fullWidth />
        <TextField select value={spec} onChange={(e) => setSpec(e.target.value)} label="Specialty" style={{width:200}}>
          <MenuItem value="">All</MenuItem>
          {specialties.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
      </div>
      <div className="row row-cols-1 row-cols-md-3 g-3">
        {filtered.map(d => (
          <div key={d.id} className="col">
            <DoctorCard doctor={d} />
          </div>
        ))}
      </div>
    </main>
  )
}
