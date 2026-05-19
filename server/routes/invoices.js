import { Router } from 'express'
import { runQuery, runGet, runRun } from '../db/index.js'
import { rowToCamel, addMarketLabels, addStatusLabels, parseJsonField } from '../utils/helpers.js'

const router = Router()

router.get('/tabs', (req, res) => {
  const statusMap = { all: null, in_progress: ['pending_classify','pending_correction','pending_match','pending_approval','pending_posting'], completed: ['completed','posted'], rejected: ['rejected'], exception: ['exception'], paid: ['paid'] }
  const labels = { all: { zh: '全部发票', en: 'All Invoices' }, in_progress: { zh: '进行中', en: 'In Progress' }, completed: { zh: '已完成', en: 'Completed' }, rejected: { zh: '已拒绝', en: 'Rejected' }, exception: { zh: '异常挂起', en: 'Exception' }, paid: { zh: '已付款', en: 'Paid' } }
  const tabs = []
  for (const [id, statuses] of Object.entries(statusMap)) {
    let count
    if (!statuses) { count = runGet('SELECT COUNT(*) as cnt FROM invoices')?.cnt || 0 }
    else { const ph = statuses.map(() => '?').join(','); count = runGet(`SELECT COUNT(*) as cnt FROM invoices WHERE status IN (${ph})`, statuses)?.cnt || 0 }
    tabs.push({ id, labelZh: labels[id].zh, labelEn: labels[id].en, count })
  }
  res.json(tabs)
})

router.get('/', (req, res) => {
  const { status, market, page = '1', pageSize = '20' } = req.query
  let sql = 'SELECT * FROM invoices WHERE 1=1'
  const params = []
  if (status && status !== 'all') {
    const sm = { in_progress: ['pending_classify','pending_correction','pending_match','pending_approval','pending_posting'], completed: ['completed','posted'], rejected: ['rejected'], exception: ['exception'], paid: ['paid'] }
    if (sm[status]) { const ph = sm[status].map(() => '?').join(','); sql += ` AND status IN (${ph})`; params.push(...sm[status]) }
    else { sql += ' AND status = ?'; params.push(status) }
  }
  if (market) { sql += ' AND market = ?'; params.push(market) }
  const countSql = sql.replace('SELECT *', 'SELECT COUNT(*) as cnt')
  const total = runGet(countSql, params)?.cnt || 0
  const offset = (parseInt(page) - 1) * parseInt(pageSize)
  sql += ' ORDER BY submitted_at DESC LIMIT ? OFFSET ?'
  params.push(parseInt(pageSize), offset)
  const rows = runQuery(sql, params)
  const data = rows.map(r => { const row = rowToCamel(r); addStatusLabels(row); addMarketLabels(row); parseJsonField(row, 'fieldConfidences'); parseJsonField(row, 'differenceTypes'); return row })
  res.json({ data, total, page: parseInt(page), pageSize: parseInt(pageSize) })
})

router.get('/:id', (req, res) => {
  const row = runGet('SELECT * FROM invoices WHERE id = ?', [req.params.id])
  if (!row) return res.status(404).json({ error: 'Invoice not found' })
  const result = rowToCamel(row); addStatusLabels(result); addMarketLabels(result); parseJsonField(result, 'fieldConfidences'); parseJsonField(result, 'differenceTypes')
  const lineItems = runQuery('SELECT * FROM invoice_line_items WHERE invoice_id = ?', [req.params.id])
  result.lineItems = lineItems.map(li => { const item = rowToCamel(li); parseJsonField(item, 'fieldConfidences'); return item })
  res.json(result)
})

router.patch('/:id/status', (req, res) => {
  const { status } = req.body
  if (!status) return res.status(400).json({ error: 'status is required' })
  runRun('UPDATE invoices SET status = ? WHERE id = ?', [status, req.params.id])
  res.json({ success: true })
})

export default router
