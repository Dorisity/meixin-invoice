import express from 'express'
import cors from 'cors'
import { initDb, saveDb } from './db/index.js'
import { createTables } from './db/schema.js'
import dashboardRoutes from './routes/dashboard.js'
import invoiceRoutes from './routes/invoices.js'
import processingRoutes from './routes/processing.js'
import postingRoutes from './routes/posting.js'
import nonpoRoutes from './routes/nonpo.js'
import archiveRoutes from './routes/archive.js'
import settingsRoutes from './routes/settings.js'
import aiTrainingRoutes from './routes/ai-training.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    process.env.FRONTEND_URL,
  ].filter(Boolean),
  credentials: true,
}))
app.use(express.json())

app.use('/api/dashboard', dashboardRoutes)
app.use('/api/inbox', invoiceRoutes)
app.use('/api/invoices', invoiceRoutes)
app.use('/api/processing', processingRoutes)
app.use('/api/posting', postingRoutes)
app.use('/api/non-po', nonpoRoutes)
app.use('/api/archive', archiveRoutes)
app.use('/api/settings', settingsRoutes)
app.use('/api/ai-training', aiTrainingRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use((err, req, res, _next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error', message: err.message })
})

async function start() {
  await initDb()
  createTables()
  saveDb()

  app.listen(PORT, () => {
    console.log(`🚀 Meixin Invoice API running at http://localhost:${PORT}`)
    console.log(`   API base: http://localhost:${PORT}/api`)
  })
}

start()
