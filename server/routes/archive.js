import { Router } from 'express'
import { runQuery, runGet, runRun } from '../db/index.js'
import { rowToCamel, addMarketLabels, addStatusLabels } from '../utils/helpers.js'

const router = Router()

router.get('/invoices', (req, res) => {
  const { status, market, page = '1', pageSize = '20' } = req.query
  let sql = "SELECT * FROM invoices WHERE status IN ('posted','paid','rejected','completed')"
  const params = []
  if (status) { sql += ' AND status = ?'; params.push(status) }
  if (market) { sql += ' AND market = ?'; params.push(market) }
  const total = runGet(sql.replace('SELECT *', 'SELECT COUNT(*) as cnt'), params)?.cnt || 0
  const offset = (parseInt(page) - 1) * parseInt(pageSize)
  sql += ' ORDER BY submitted_at DESC LIMIT ? OFFSET ?'
  params.push(parseInt(pageSize), offset)
  const rows = runQuery(sql, params)
  res.json({ data: rows.map(r => { const row = rowToCamel(r); addStatusLabels(row); addMarketLabels(row); return row }), total, page: parseInt(page), pageSize: parseInt(pageSize) })
})

router.get('/reports/kpi', (req, res) => {
  const total = runGet("SELECT COUNT(*) as cnt FROM invoices WHERE status NOT IN ('pending_classify')")?.cnt || 0
  const processed = runGet("SELECT COUNT(*) as cnt FROM invoices WHERE status IN ('posted','paid','completed')")?.cnt || 0
  const exceptions = runGet("SELECT COUNT(*) as cnt FROM invoices WHERE status = 'exception'")?.cnt || 0
  const matched = runGet("SELECT COUNT(*) as cnt FROM invoices WHERE match_status = 'reviewed'")?.cnt || 0
  res.json([
    { id: 'kpi-1', labelZh: '本月处理量', labelEn: 'Processed This Month', value: processed, unit: '笔', trend: 5 },
    { id: 'kpi-2', labelZh: '本月收到量', labelEn: 'Received This Month', value: total, unit: '笔', trend: 8 },
    { id: 'kpi-3', labelZh: '平均处理天数', labelEn: 'Avg Processing Days', value: 2.3, unit: '天', trend: -0.2 },
    { id: 'kpi-4', labelZh: '异常率', labelEn: 'Exception Rate', value: total > 0 ? Math.round((exceptions / total) * 1000) / 10 : 0, unit: '%', trend: -1.2 },
    { id: 'kpi-5', labelZh: '自动匹配率', labelEn: 'Auto Match Rate', value: total > 0 ? Math.round((matched / total) * 1000) / 10 : 0, unit: '%', trend: 3.5 },
    { id: 'kpi-6', labelZh: 'D365过账成功率', labelEn: 'D365 Posting Success Rate', value: 96.2, unit: '%', trend: 1.2 },
    { id: 'kpi-7', labelZh: 'OCR准确率', labelEn: 'OCR Accuracy', value: 89.5, unit: '%', trend: 2.1 },
  ])
})

router.get('/reports/monthly', (req, res) => {
  res.json([
    { month: '2026-01', received: 35, processed: 32, posted: 30, rate: 91, exceptions: 3, avgDays: 2.5, ocrRate: 84.2 },
    { month: '2026-02', received: 42, processed: 38, posted: 36, rate: 90, exceptions: 4, avgDays: 2.3, ocrRate: 86.5 },
    { month: '2026-03', received: 48, processed: 45, posted: 43, rate: 94, exceptions: 3, avgDays: 2.1, ocrRate: 88.0 },
    { month: '2026-04', received: 43, processed: 40, posted: 38, rate: 93, exceptions: 2, avgDays: 2.0, ocrRate: 89.5 },
  ])
})

router.get('/reports/exception', (req, res) => {
  res.json({
    byType: [{ type: 'price', labelZh: '价格差异', labelEn: 'Price Difference', count: 35 }, { type: 'quantity', labelZh: '数量差异', labelEn: 'Quantity Difference', count: 25 }, { type: 'po_missing', labelZh: 'PO无效', labelEn: 'Invalid PO', count: 18 }, { type: 'tax', labelZh: '税率差异', labelEn: 'Tax Rate Difference', count: 12 }, { type: 'low_confidence', labelZh: '信心过低', labelEn: 'Low Confidence', count: 10 }],
    trend: [{ month: '2026-01', count: 15 }, { month: '2026-02', count: 12 }, { month: '2026-03', count: 18 }, { month: '2026-04', count: 10 }],
    byDept: [{ deptZh: '采购部', deptEn: 'Procurement', count: 28 }, { deptZh: 'AP组', deptEn: 'AP Team', count: 22 }, { deptZh: '税务/财务', deptEn: 'Tax/Finance', count: 15 }, { deptZh: '人工纠错', deptEn: 'Manual Correction', count: 10 }],
    sla: { target: 95, current: 92.3, within: 48, total: 52 },
  })
})

router.get('/reports/unpaid-po', (req, res) => {
  res.json({
    kpis: [{ id: 'up-1', labelZh: '未付款总额', labelEn: 'Total Unpaid', value: 285600, currency: 'SGD' }, { id: 'up-2', labelZh: '逾期笔数', labelEn: 'Overdue Count', value: 12, unit: '笔' }, { id: 'up-3', labelZh: '平均账龄', labelEn: 'Avg Aging', value: 23, unit: '天' }, { id: 'up-4', labelZh: '高风险占比', labelEn: 'High Risk Ratio', value: 18, unit: '%' }],
    aging: [{ range: '0-30天', rangeEn: '0-30 Days', count: 45 }, { range: '31-60天', rangeEn: '31-60 Days', count: 28 }, { range: '61-90天', rangeEn: '61-90 Days', count: 15 }, { range: '90天以上', rangeEn: '90+ Days', count: 12 }],
    riskList: [{ poNo: 'PO-2026-0089', supplierZh: '越南供应商A', supplierEn: 'Vietnam Supplier A', amount: 125000000, currency: 'VND', agingDays: 45, riskLevel: 'high' }, { poNo: 'PO-2026-0115', supplierZh: '越南供应商F', supplierEn: 'Vietnam Supplier F', amount: 67800000, currency: 'VND', agingDays: 38, riskLevel: 'high' }, { poNo: 'PO-2026-0070', supplierZh: '泰国供应商J', supplierEn: 'Thailand Supplier J', amount: 156000, currency: 'THB', agingDays: 52, riskLevel: 'critical' }],
  })
})

router.get('/reports/soa', (req, res) => {
  const total = runGet('SELECT COUNT(*) as cnt FROM soa_summaries')?.cnt || 0
  const matched = runGet("SELECT COUNT(*) as cnt FROM soa_summaries WHERE status = 'matched'")?.cnt || 0
  const hasDiff = runGet("SELECT COUNT(*) as cnt FROM soa_summaries WHERE status = 'has_diff'")?.cnt || 0
  res.json({
    summary: { reconciled: matched, total, hasDiff, missingInvoice: 2 },
    diffTypes: [{ type: 'amount_mismatch', labelZh: '金额不一致', labelEn: 'Amount Mismatch', count: 2 }, { type: 'missing_invoice', labelZh: '缺失发票', labelEn: 'Missing Invoice', count: 2 }, { type: 'paid_not_marked', labelZh: '已付未标记', labelEn: 'Paid Not Marked', count: 1 }],
    trend: [{ month: '2026-01', matched: 15, diff: 3 }, { month: '2026-02', matched: 18, diff: 2 }, { month: '2026-03', matched: 20, diff: 4 }, { month: '2026-04', matched: 18, diff: 4 }],
    details: runQuery('SELECT * FROM soa_summaries ORDER BY period DESC').map(r => rowToCamel(r)),
  })
})

router.get('/audit', (req, res) => {
  const { page = '1', pageSize = '20' } = req.query
  const total = runGet('SELECT COUNT(*) as cnt FROM audit_logs')?.cnt || 0
  const offset = (parseInt(page) - 1) * parseInt(pageSize)
  const rows = runQuery('SELECT * FROM audit_logs ORDER BY timestamp DESC LIMIT ? OFFSET ?', [parseInt(pageSize), offset])
  const al = { approve: { zh: '审批', en: 'Approve' }, modify: { zh: '修改', en: 'Modify' }, classify: { zh: '分类', en: 'Classify' }, reject: { zh: '拒绝', en: 'Reject' }, post: { zh: '过账', en: 'Post' }, export: { zh: '导出', en: 'Export' }, sync: { zh: '同步', en: 'Sync' }, login: { zh: '登录', en: 'Login' } }
  const ol = { invoice: { zh: '发票', en: 'Invoice' }, report: { zh: '报表', en: 'Report' }, supplier: { zh: '供应商', en: 'Supplier' }, system: { zh: '系统', en: 'System' } }
  res.json({ data: rows.map(r => { const row = rowToCamel(r); const a = al[row.actionType]; row.actionTypeLabelZh = a?.zh || ''; row.actionTypeLabelEn = a?.en || ''; const o = ol[row.objectType]; row.objectTypeLabelZh = o?.zh || ''; row.objectTypeLabelEn = o?.en || ''; return row }), total, page: parseInt(page), pageSize: parseInt(pageSize) })
})

export default router
