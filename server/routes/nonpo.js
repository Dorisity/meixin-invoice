import { Router } from 'express'
import { runQuery, runRun } from '../db/index.js'
import { rowToCamel, addMarketLabels, parseJsonField } from '../utils/helpers.js'

const router = Router()

router.get('/', (req, res) => {
  const rows = runQuery("SELECT * FROM invoices WHERE classify_type = 'non_po' OR (ai_guess = 'non_po' AND status IN ('pending_classify','pending_correction','pending_approval','pending_posting')) ORDER BY submitted_at DESC")
  res.json(rows.map(r => { const row = rowToCamel(r); addMarketLabels(row); parseJsonField(row, 'fieldConfidences'); return row }))
})

router.patch('/:id', (req, res) => {
  const { suggestedStore, suggestedStoreEn, suggestedAccount, suggestedAccountEn, status } = req.body
  const updates = []; const values = []
  if (suggestedStore !== undefined) { updates.push('suggested_store = ?'); values.push(suggestedStore) }
  if (suggestedStoreEn !== undefined) { updates.push('suggested_store_en = ?'); values.push(suggestedStoreEn) }
  if (suggestedAccount !== undefined) { updates.push('suggested_account = ?'); values.push(suggestedAccount) }
  if (suggestedAccountEn !== undefined) { updates.push('suggested_account_en = ?'); values.push(suggestedAccountEn) }
  if (status !== undefined) { updates.push('status = ?'); values.push(status) }
  if (updates.length === 0) return res.status(400).json({ error: 'No fields to update' })
  values.push(req.params.id)
  runRun(`UPDATE invoices SET ${updates.join(', ')} WHERE id = ?`, values)
  res.json({ success: true })
})

export default router
