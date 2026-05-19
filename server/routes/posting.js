import { Router } from 'express'
import { runQuery, runGet, runRun } from '../db/index.js'
import { ERROR_TYPE_LABELS, SOA_DIFF_TYPE_LABELS, INVOICE_STATUS_LABELS, rowToCamel, addMarketLabels } from '../utils/helpers.js'

const router = Router()

router.get('/pending', (req, res) => {
  const rows = runQuery("SELECT * FROM invoices WHERE status = 'pending_posting' ORDER BY submitted_at DESC")
  res.json(rows.map(r => {
    const row = rowToCamel(r); addMarketLabels(row)
    if (row.errorType) { const l = ERROR_TYPE_LABELS[row.errorType]; row.errorTypeLabelZh = l?.zh || ''; row.errorTypeLabelEn = l?.en || '' }
    return row
  }))
})

router.post('/pending/:id/retry', (req, res) => {
  const row = runGet('SELECT retry_count FROM invoices WHERE id = ?', [req.params.id])
  if (!row) return res.status(404).json({ error: 'Invoice not found' })
  const newRetry = (row.retry_count || 0) + 1
  if (newRetry >= 3) runRun("UPDATE invoices SET retry_count = ?, status = 'exception' WHERE id = ?", [newRetry, req.params.id])
  else runRun('UPDATE invoices SET retry_count = ? WHERE id = ?', [newRetry, req.params.id])
  res.json({ success: true, retryCount: newRetry })
})

router.get('/soa', (req, res) => {
  const rows = runQuery('SELECT * FROM soa_summaries ORDER BY period DESC')
  const sl = { matched: { zh: '已匹配', en: 'Matched' }, has_diff: { zh: '存在差异', en: 'Has Difference' }, pending: { zh: '待处理', en: 'Pending' } }
  res.json(rows.map(r => { const row = rowToCamel(r); const s = sl[row.status]; row.statusLabelZh = s?.zh || ''; row.statusLabelEn = s?.en || ''; return row }))
})

router.get('/soa/:id/diffs', (req, res) => {
  const rows = runQuery('SELECT * FROM soa_diff_details WHERE soa_summary_id = ?', [req.params.id])
  res.json(rows.map(r => {
    const row = rowToCamel(r)
    if (row.diffType) { const l = SOA_DIFF_TYPE_LABELS[row.diffType]; row.diffTypeLabelZh = l?.zh || ''; row.diffTypeLabelEn = l?.en || '' }
    if (row.linkedInvoiceStatus) { const l = INVOICE_STATUS_LABELS[row.linkedInvoiceStatus]; row.linkedInvoiceStatusLabelZh = l?.zh || null; row.linkedInvoiceStatusLabelEn = l?.en || null }
    row.isUnpaid = !!row.isUnpaid
    return row
  }))
})

export default router
