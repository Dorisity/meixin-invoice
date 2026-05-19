import { Router } from 'express'
import { runQuery, runGet } from '../db/index.js'
import { STATUS_LABELS, rowToCamel, addStatusLabels } from '../utils/helpers.js'

const router = Router()

router.get('/kpi', (req, res) => {
  const statusCounts = { pending_classify: 0, pending_correction: 0, pending_match: 0, pending_approval: 0, pending_posting: 0 }
  const rows = runQuery(`SELECT status, COUNT(*) as cnt FROM invoices WHERE status IN ('pending_classify','pending_correction','pending_match','pending_approval','pending_posting') GROUP BY status`)
  for (const r of rows) statusCounts[r.status] = r.cnt
  res.json([
    { id: 'pending-classify', labelZh: '待分类', labelEn: 'To Classify', count: statusCounts.pending_classify, icon: 'Layers', color: 'info' },
    { id: 'pending-correction', labelZh: '待纠错', labelEn: 'To Correct', count: statusCounts.pending_correction, icon: 'PenLine', color: 'warning' },
    { id: 'pending-match', labelZh: '待匹配', labelEn: 'To Match', count: statusCounts.pending_match, icon: 'GitCompareArrows', color: 'primary' },
    { id: 'pending-approval', labelZh: '待审批', labelEn: 'To Approve', count: statusCounts.pending_approval, icon: 'ShieldCheck', color: 'danger' },
    { id: 'pending-posting', labelZh: '待过账', labelEn: 'To Post', count: statusCounts.pending_posting, icon: 'Send', color: 'success' },
  ])
})

router.get('/stats', (req, res) => {
  const total = runGet('SELECT COUNT(*) as cnt FROM invoices')?.cnt || 1
  const processed = runGet(`SELECT COUNT(*) as cnt FROM invoices WHERE status IN ('posted','paid','completed')`)?.cnt || 0
  res.json({ processedCount: processed, stpRate: Math.round((processed / total) * 1000) / 10, avgProcessingTime: '2h 15m' })
})

router.get('/recent', (req, res) => {
  const rows = runQuery('SELECT id, invoice_no, supplier_name, supplier_name_en, amount, currency, status, submitted_at FROM invoices ORDER BY submitted_at DESC LIMIT 10')
  res.json(rows.map(r => { const row = rowToCamel(r); addStatusLabels(row); return row }))
})

export default router
