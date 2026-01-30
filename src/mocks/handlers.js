import { rest } from 'msw'
import doctors from '../data/doctors.json'

export const handlers = [
  rest.get('/api/doctors', (req, res, ctx) => {
    return res(ctx.delay(300), ctx.status(200), ctx.json(doctors))
  }),

  rest.post('/api/appointments', async (req, res, ctx) => {
    const body = await req.json()
    const id = `a_${Date.now()}`
    const appt = { id, ...body }
    return res(ctx.status(201), ctx.json(appt))
  })
]
