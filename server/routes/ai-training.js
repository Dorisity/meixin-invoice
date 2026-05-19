import { Router } from 'express'
import { runQuery, runGet, runRun } from '../db/index.js'
import { v4 as uuidv4 } from 'uuid'
import { REVIEW_STATUS_LABELS, KV_STATUS_LABELS, TRAINING_STATUS_LABELS, rowToCamel, parseJsonField } from '../utils/helpers.js'

const router = Router()

router.get('/reviews', (req, res) => {
  res.json(runQuery('SELECT * FROM review_records ORDER BY corrected_at DESC').map(r => { const row = rowToCamel(r); const sl = REVIEW_STATUS_LABELS[row.status]; row.statusLabelZh = sl?.zh || ''; row.statusLabelEn = sl?.en || ''; return row }))
})

router.patch('/reviews/:id', (req, res) => {
  const { status } = req.body
  if (!['pending','learned','ignored'].includes(status)) return res.status(400).json({ error: 'Invalid status' })
  runRun('UPDATE review_records SET status = ? WHERE id = ?', [status, req.params.id])
  res.json({ success: true })
})

router.get('/knowledge', (req, res) => {
  res.json(runQuery('SELECT * FROM knowledge_versions ORDER BY released_at DESC').map(r => { const row = rowToCamel(r); const sl = KV_STATUS_LABELS[row.status]; row.statusLabelZh = sl?.zh || ''; row.statusLabelEn = sl?.en || ''; parseJsonField(row, 'sampleBreakdown'); parseJsonField(row, 'accuracyDetails'); return row }))
})

router.get('/jobs', (req, res) => {
  const row = runGet('SELECT * FROM training_jobs LIMIT 1')
  if (!row) return res.json({})
  const result = rowToCamel(row); const sl = TRAINING_STATUS_LABELS[result.status]; result.statusLabelZh = sl?.zh || ''; result.statusLabelEn = sl?.en || ''
  res.json(result)
})

router.post('/jobs/trigger', (req, res) => {
  const { datasetZh, datasetEn, sampleCount } = req.body
  const id = uuidv4()
  runRun("INSERT INTO training_jobs (id,dataset_zh,dataset_en,status,progress,old_accuracy,new_accuracy,started_at,sample_count) VALUES (?,?,?,'training',0,91.2,NULL,datetime('now'),?)", [id, datasetZh || '全市场样本集', datasetEn || 'All Markets Dataset', sampleCount || 156])
  const row = runGet('SELECT * FROM training_jobs WHERE id = ?', [id])
  const result = rowToCamel(row); const sl = TRAINING_STATUS_LABELS[result.status]; result.statusLabelZh = sl?.zh || ''; result.statusLabelEn = sl?.en || ''
  res.json(result)
})

router.get('/chat', (req, res) => {
  res.json(runQuery('SELECT * FROM chat_messages ORDER BY timestamp ASC').map(r => rowToCamel(r)))
})

router.post('/chat', (req, res) => {
  const { role, contentZh, contentEn, configPreview } = req.body
  const id = uuidv4()
  const now = new Date().toISOString().replace('T', ' ').slice(0, 19)
  runRun('INSERT INTO chat_messages (id,role,content_zh,content_en,timestamp,config_preview) VALUES (?,?,?,?,?,?)', [id, role, contentZh, contentEn, now, configPreview || null])
  res.json(rowToCamel(runGet('SELECT * FROM chat_messages WHERE id = ?', [id])))
})

export default router
