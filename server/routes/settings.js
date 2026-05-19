import { Router } from 'express'
import { runQuery, runGet, runRun } from '../db/index.js'
import { SERVICE_STATUS_LABELS, DS_TYPE_LABELS, REMINDER_METHOD_LABELS, SLA_STATUS_LABELS, CURRENCY_LABELS, TAX_LABELS, FREQUENCY_LABELS, rowToCamel, addMarketLabels, parseJsonField } from '../utils/helpers.js'

const router = Router()

router.get('/suppliers', (req, res) => {
  const rows = runQuery('SELECT * FROM suppliers ORDER BY name_zh')
  const sl = { active: { zh: '启用', en: 'Active' }, inactive: { zh: '禁用', en: 'Inactive' } }
  res.json(rows.map(r => { const row = rowToCamel(r); addMarketLabels(row); const s = sl[row.status]; row.statusLabelZh = s?.zh || ''; row.statusLabelEn = s?.en || ''; return row }))
})

router.post('/suppliers', (req, res) => {
  const { id, code, nameZh, nameEn, taxId, alias, market, status } = req.body
  runRun('INSERT INTO suppliers (id,code,name_zh,name_en,tax_id,alias,market,status,last_sync_at) VALUES (?,?,?,?,?,?,?,?,datetime(\'now\'))', [id, code, nameZh, nameEn, taxId, alias || '', market, status || 'active'])
  res.json({ success: true })
})

router.put('/suppliers/:id', (req, res) => {
  const fields = req.body; const updates = []; const values = []
  for (const [key, val] of Object.entries(fields)) { const sk = key.replace(/([A-Z])/g, '_$1').toLowerCase(); updates.push(`${sk} = ?`); values.push(val) }
  if (!updates.length) return res.status(400).json({ error: 'No fields' })
  values.push(req.params.id); runRun(`UPDATE suppliers SET ${updates.join(', ')} WHERE id = ?`, values)
  res.json({ success: true })
})

router.get('/templates', (req, res) => {
  const rows = runQuery('SELECT * FROM invoice_templates ORDER BY name_zh')
  res.json(rows.map(r => { const row = rowToCamel(r); row.fieldMappings = runQuery('SELECT * FROM template_field_mappings WHERE template_id = ?', [r.id]).map(m => rowToCamel(m)); return row }))
})

router.get('/match-rules', (req, res) => {
  const rows = runQuery('SELECT * FROM match_rule_configs ORDER BY market')
  res.json(rows.map(r => { const row = rowToCamel(r); addMarketLabels(row); parseJsonField(row, 'matchFields'); return row }))
})

router.put('/match-rules/:id', (req, res) => {
  const fields = req.body; const updates = []; const values = []
  for (const [key, val] of Object.entries(fields)) { const sk = key.replace(/([A-Z])/g, '_$1').toLowerCase(); updates.push(`${sk} = ?`); values.push(typeof val === 'object' ? JSON.stringify(val) : val) }
  if (!updates.length) return res.status(400).json({ error: 'No fields' })
  values.push(req.params.id); runRun(`UPDATE match_rule_configs SET ${updates.join(', ')} WHERE id = ?`, values)
  res.json({ success: true })
})

router.get('/users', (req, res) => {
  const rows = runQuery('SELECT * FROM system_users ORDER BY name_zh')
  const sl = { active: { zh: '启用', en: 'Active' }, inactive: { zh: '禁用', en: 'Inactive' } }
  res.json(rows.map(r => { const row = rowToCamel(r); parseJsonField(row, 'roles'); const s = sl[row.status]; row.statusLabelZh = s?.zh || ''; row.statusLabelEn = s?.en || ''; return row }))
})

router.put('/users/:id', (req, res) => {
  const fields = req.body; const updates = []; const values = []
  for (const [key, val] of Object.entries(fields)) { const sk = key.replace(/([A-Z])/g, '_$1').toLowerCase(); updates.push(`${sk} = ?`); values.push(typeof val === 'object' ? JSON.stringify(val) : val) }
  if (!updates.length) return res.status(400).json({ error: 'No fields' })
  values.push(req.params.id); runRun(`UPDATE system_users SET ${updates.join(', ')} WHERE id = ?`, values)
  res.json({ success: true })
})

router.get('/market-rules', (req, res) => {
  const rows = runQuery('SELECT * FROM market_rules ORDER BY market')
  res.json(rows.map(r => { const row = rowToCamel(r); addMarketLabels(row); const cl = CURRENCY_LABELS[row.currency]; row.currencyLabelZh = cl?.zh || ''; row.currencyLabelEn = cl?.en || ''; const tl = TAX_LABELS[row.taxRate]; row.taxLabelZh = tl?.zh || ''; row.taxLabelEn = tl?.en || ''; parseJsonField(row, 'requiredFields'); return row }))
})

router.put('/market-rules/:id', (req, res) => {
  const fields = req.body; const updates = []; const values = []
  for (const [key, val] of Object.entries(fields)) { const sk = key.replace(/([A-Z])/g, '_$1').toLowerCase(); updates.push(`${sk} = ?`); values.push(typeof val === 'object' ? JSON.stringify(val) : val) }
  if (!updates.length) return res.status(400).json({ error: 'No fields' })
  values.push(req.params.id); runRun(`UPDATE market_rules SET ${updates.join(', ')} WHERE id = ?`, values)
  res.json({ success: true })
})

router.get('/risk', (req, res) => {
  const row = runGet('SELECT * FROM risk_control_config WHERE id = 1')
  res.json(row ? rowToCamel(row) : {})
})

router.put('/risk', (req, res) => {
  const { autoPostThreshold, highRiskApprovalThreshold, creditNoteThreshold, confidenceThreshold, sampleAuditRate } = req.body
  runRun('UPDATE risk_control_config SET auto_post_threshold=?,high_risk_approval_threshold=?,credit_note_threshold=?,confidence_threshold=?,sample_audit_rate=? WHERE id=1', [autoPostThreshold, highRiskApprovalThreshold, creditNoteThreshold, confidenceThreshold, sampleAuditRate])
  res.json({ success: true })
})

router.get('/datasources', (req, res) => {
  const rows = runQuery('SELECT * FROM data_sources ORDER BY name_zh')
  const sl = { active: { zh: '启用', en: 'Active' }, inactive: { zh: '禁用', en: 'Inactive' } }
  res.json(rows.map(r => { const row = rowToCamel(r); addMarketLabels(row); const tl = DS_TYPE_LABELS[row.type]; row.typeLabelZh = tl?.zh || ''; row.typeLabelEn = tl?.en || ''; const fl = FREQUENCY_LABELS[row.frequency]; row.frequencyLabelZh = fl?.zh || ''; row.frequencyLabelEn = fl?.en || ''; const s = sl[row.status]; row.statusLabelZh = s?.zh || ''; row.statusLabelEn = s?.en || ''; return row }))
})

router.put('/datasources/:id', (req, res) => {
  const fields = req.body; const updates = []; const values = []
  for (const [key, val] of Object.entries(fields)) { const sk = key.replace(/([A-Z])/g, '_$1').toLowerCase(); updates.push(`${sk} = ?`); values.push(val) }
  if (!updates.length) return res.status(400).json({ error: 'No fields' })
  values.push(req.params.id); runRun(`UPDATE data_sources SET ${updates.join(', ')} WHERE id = ?`, values)
  res.json({ success: true })
})

router.get('/exception-routes', (req, res) => {
  res.json(runQuery('SELECT * FROM exception_routes ORDER BY exception_type_zh').map(r => rowToCamel(r)))
})

router.put('/exception-routes/:id', (req, res) => {
  const fields = req.body; const updates = []; const values = []
  for (const [key, val] of Object.entries(fields)) { const sk = key.replace(/([A-Z])/g, '_$1').toLowerCase(); updates.push(`${sk} = ?`); values.push(typeof val === 'boolean' ? (val ? 1 : 0) : val) }
  if (!updates.length) return res.status(400).json({ error: 'No fields' })
  values.push(req.params.id); runRun(`UPDATE exception_routes SET ${updates.join(', ')} WHERE id = ?`, values)
  res.json({ success: true })
})

router.get('/integrations', (req, res) => {
  res.json(runQuery('SELECT * FROM integration_services ORDER BY service_name_zh').map(r => { const row = rowToCamel(r); const sl = SERVICE_STATUS_LABELS[row.status]; row.statusLabelZh = sl?.zh || ''; row.statusLabelEn = sl?.en || ''; return row }))
})

router.get('/failed-queue', (req, res) => {
  res.json(runQuery('SELECT * FROM failed_queue_items ORDER BY failed_at DESC').map(r => rowToCamel(r)))
})

router.get('/sla', (req, res) => {
  const rules = runQuery('SELECT * FROM sla_rules ORDER BY exception_type_zh').map(r => { const row = rowToCamel(r); row.requiresApproval = !!row.requiresApproval; row.escalationEnabled = !!row.escalationEnabled; row.enabled = !!row.enabled; const ml = REMINDER_METHOD_LABELS[row.reminderMethod]; row.reminderMethodLabelZh = ml?.zh || ''; row.reminderMethodLabelEn = ml?.en || ''; return row })
  const records = runQuery('SELECT * FROM sla_records ORDER BY received_at DESC').map(r => { const row = rowToCamel(r); const sl = SLA_STATUS_LABELS[row.status]; row.statusLabelZh = sl?.zh || ''; row.statusLabelEn = sl?.en || ''; return row })
  res.json({ rules, records })
})

router.put('/sla-rules/:id', (req, res) => {
  const fields = req.body; const updates = []; const values = []
  for (const [key, val] of Object.entries(fields)) { const sk = key.replace(/([A-Z])/g, '_$1').toLowerCase(); updates.push(`${sk} = ?`); values.push(typeof val === 'boolean' ? (val ? 1 : 0) : val) }
  if (!updates.length) return res.status(400).json({ error: 'No fields' })
  values.push(req.params.id); runRun(`UPDATE sla_rules SET ${updates.join(', ')} WHERE id = ?`, values)
  res.json({ success: true })
})

export default router
