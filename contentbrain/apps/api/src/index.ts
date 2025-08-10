import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import { json } from 'express'
import authRouter from './routes/auth'
import videosRouter from './routes/videos'
import stripeRouter, { handleStripeWebhook } from './routes/stripe'
import { requireAuth } from './middleware/requireAuth'

const app = express()

app.use(cors({ origin: process.env.FRONTEND_URL?.split(',') || '*', credentials: true }))
app.use(morgan('dev'))

// Webhook must come before json body parser
app.post('/webhooks/stripe', express.raw({ type: 'application/json' }), handleStripeWebhook)

app.use(json({ limit: '10mb' }))

app.get('/health', (_req, res) => res.json({ ok: true }))

app.use('/auth', authRouter)
app.use('/stripe', requireAuth, stripeRouter)
app.use('/videos', requireAuth, videosRouter)

const port = process.env.PORT || 4000
app.listen(port, () => console.log(`API listening on :${port}`))