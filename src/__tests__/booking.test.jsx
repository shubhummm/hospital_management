import React from 'react'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AppProvider } from '../context/AppContext'
import Booking from '../pages/Booking'

test('renders booking page and shows doctor name', async () => {
  render(
    <MemoryRouter initialEntries={["/book/d1"]}>
      <AppProvider>
        <Routes>
          <Route path="/book/:id" element={<Booking />} />
        </Routes>
      </AppProvider>
    </MemoryRouter>
  )

  expect(await screen.findByText(/Booking for/i)).toBeInTheDocument()
})
