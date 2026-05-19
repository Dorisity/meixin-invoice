import { Router } from 'express'
import { runQuery, runGet, runRun } from '../db/index.js'
import { CLASSIFY_LABELS, MATCH_SCENE_LABELS, DIFF_TYPE_LABELS, EXCEPTION_TYPE_LABELS, CORRECTION_STATUS_LABELS, MATCH_STATUS_LABELS, rowToCamel, addMarketLabels, parseJsonField } from '../utils/helpers.js'

const router = Router()

router.get('/classify', (req, res) => {
  const rows = runQuery("SELECT * FROM invoices WHERE status = 'pending_classify' ORDER BY submitted_at DESC")
  res.json(rows.map(r => {
    const row = rowToCamel(r); addMarketLabels(row); parseJsonField(row, 'fieldConfidences')
    if (row.aiGuess) { const l = CLASSIFY_LABELS[row.aiGuess]; row.aiGuessLabelZh = l?.zh || ''; row.aiGuessLabelEn = l?.en || '' }
    return row
  }))
})

router.patch('/classify/:id', (req, res) => {
  const { classifyType } = req.body
  if (!classifyType) return res.status(400).json({ error: 'classifyType is required' })
  runRun("UPDATE invoices SET status = 'pending_correction', classify_type = ?, ai_guess = ? WHERE id = ?", [classifyType, classifyType, req.params.id])
  res.json({ success: true })
})

router.get('/correction', (req, res) => {
  const rows = runQuery("SELECT * FROM invoices WHERE status = 'pending_correction' ORDER BY submitted_at DESC")
  res.json(rows.map(r => {
    const row = rowToCamel(r); addMarketLabels(row); parseJsonField(row, 'fieldConfidences')
    const cs = CORRECTION_STATUS_LABELS[row.correctionStatus || 'pending']; row.correctionStatusLabelZh = cs?.zh || ''; row.correctionStatusLabelEn = cs?.en || ''
    row.lineItems = runQuery('SELECT * FROM invoice_line_items WHERE invoice_id = ?', [r.id]).map(li => { const item = rowToCamel(li); parseJsonField(item, 'fieldConfidences'); return item })
    return row
  }))
})

router.patch('/correction/:id', (req, res) => {
  runRun("UPDATE invoices SET correction_status = 'corrected', status = 'pending_match' WHERE id = ?", [req.params.id])
  res.json({ success: true })
})

router.get('/match', (req, res) => {
  const rows = runQuery("SELECT * FROM invoices WHERE status = 'pending_match' ORDER BY submitted_at DESC")
  res.json(rows.map(r => {
    const row = rowToCamel(r); addMarketLabels(row); parseJsonField(row, 'differenceTypes')
    if (row.matchScene) { const l = MATCH_SCENE_LABELS[row.matchScene]; row.matchSceneLabelZh = l?.zh || ''; row.matchSceneLabelEn = l?.en || '' }
    if (row.differenceTypes) { row.differenceTypesLabelZh = row.differenceTypes.map(t => DIFF_TYPE_LABELS[t]?.zh || t).join('、'); row.differenceTypesLabelEn = row.differenceTypes.map(t => DIFF_TYPE_LABELS[t]?.en || t).join(', ') }
    const ms = MATCH_STATUS_LABELS[row.matchStatus || 'pending_review']; row.matchStatusLabelZh = ms?.zh || ''; row.matchStatusLabelEn = ms?.en || ''
    return row
  }))
})

router.patch('/match/:id', (req, res) => {
  const { matchStatus } = req.body
  if (matchStatus === 'reviewed') { runRun("UPDATE invoices SET match_status = 'reviewed', status = 'pending_approval' WHERE id = ?", [req.params.id]) }
  else { runRun('UPDATE invoices SET match_status = ? WHERE id = ?', [matchStatus, req.params.id]) }
  res.json({ success: true })
})

router.get('/approval', (req, res) => {
  const rows = runQuery("SELECT * FROM invoices WHERE status = 'pending_approval' ORDER BY submitted_at DESC")
  res.json(rows.map(r => {
    const row = rowToCamel(r); addMarketLabels(row)
    if (row.exceptionType) { const l = EXCEPTION_TYPE_LABELS[row.exceptionType]; row.exceptionTypeLabelZh = l?.zh || ''; row.exceptionTypeLabelEn = l?.en || '' }
    return row
  }))
})

router.post('/approval/:id/approve', (req, res) => {
  runRun("UPDATE invoices SET status = 'pending_posting' WHERE id = ?", [req.params.id])
  res.json({ success: true })
})

router.post('/approval/:id/reject', (req, res) => {
  const { reason } = req.body
  runRun("UPDATE invoices SET status = 'rejected', reason = ? WHERE id = ?", [reason || '', req.params.id])
  res.json({ success: true })
})

export default router
