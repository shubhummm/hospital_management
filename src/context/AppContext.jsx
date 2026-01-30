import React, { createContext, useEffect, useState } from 'react'
import doctorsData from '../data/doctors.json'

export const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [doctors, setDoctors] = useState([])
  const [appointments, setAppointments] = useState([])
  const [user, setUser] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem('hm_appointments')
    if (stored) setAppointments(JSON.parse(stored))
    const storedUser = localStorage.getItem('hm_user')
    if (storedUser) setUser(JSON.parse(storedUser))
  }, [])

  useEffect(() => {
    localStorage.setItem('hm_appointments', JSON.stringify(appointments))
  }, [appointments])

  useEffect(() => {
    if (user) localStorage.setItem('hm_user', JSON.stringify(user))
  }, [user])

  useEffect(() => {
    // Load doctors from API (MSW) with graceful fallback to local JSON
    fetch('/api/doctors')
      .then((r) => {
        if (!r.ok) throw new Error('fetch failed')
        return r.json()
      })
      .then((data) => setDoctors(data))
      .catch(() => setDoctors(doctorsData))
  }, [])

  async function addAppointment({ doctorId, date, time, patient }) {
    // try to persist to API, fallback to client-side handling
    try {
      const body = { doctorId, date, time, patient }
      const r = await fetch('/api/appointments', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      if (r.ok) {
        const appt = await r.json()
        // add doctorName for display
        const doctor = doctors.find((d) => d.id === doctorId)
        const full = { ...appt, doctorName: doctor?.name || 'Unknown' }
        setAppointments((s) => [...s, full])
        return full
      }
    } catch (err) {
      // fallback to client-side only
    }

    const id = `a_${Date.now()}`
    const doctor = doctors.find((d) => d.id === doctorId)
    const appt = { id, doctorId, doctorName: doctor?.name || 'Unknown', date, time, patient }
    setAppointments((s) => [...s, appt])
    return appt
  }

  function cancelAppointment(id) {
    setAppointments((s) => s.filter((a) => a.id !== id))
  }

  function setUserProfile(profile) {
    setUser(profile)
  }

  const specialties = Array.from(new Set(doctors.map((d) => d.specialty)))

  return (
    <AppContext.Provider value={{ doctors, specialties, appointments, addAppointment, cancelAppointment, user, setUserProfile }}>
      {children}
    </AppContext.Provider>
  )
}
