import React from 'react'

export default function Footer(){
  return (
    <footer className="py-4 text-center mt-auto bg-light">
      <div className="container-fluid small">© {new Date().getFullYear()} Hospital Appointment System — Demo SPA</div>
    </footer>
  )
}
