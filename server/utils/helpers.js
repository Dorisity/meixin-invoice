const MARKET_LABELS = {
  vn: { zh: '越南', en: 'Vietnam' },
  th: { zh: '泰国', en: 'Thailand' },
  sg: { zh: '新加坡', en: 'Singapore' },
  kh: { zh: '柬埔寨', en: 'Cambodia' },
  la: { zh: '老挝', en: 'Laos' },
}

const STATUS_LABELS = {
  pending_classify: { zh: '待分类', en: 'To Classify' },
  pending_correction: { zh: '待纠错', en: 'To Correct' },
  pending_match: { zh: '待匹配', en: 'To Match' },
  pending_approval: { zh: '待审批', en: 'To Approve' },
  pending_posting: { zh: '待过账', en: 'To Post' },
  posted: { zh: '已过账', en: 'Posted' },
  rejected: { zh: '已拒绝', en: 'Rejected' },
  paid: { zh: '已付款', en: 'Paid' },
  exception: { zh: '异常挂起', en: 'Exception' },
  completed: { zh: '已完成', en: 'Completed' },
}

const CLASSIFY_LABELS = {
  po: { zh: 'PO发票', en: 'PO Invoice' },
  non_po: { zh: '非PO发票', en: 'Non-PO Invoice' },
  soa: { zh: 'SOA对账单', en: 'SOA Statement' },
}

const MATCH_SCENE_LABELS = {
  one_to_one: { zh: '一对一匹配', en: '1-to-1 Match' },
  one_to_many: { zh: '一对多匹配', en: '1-to-Many Match' },
}

const DIFF_TYPE_LABELS = {
  price: { zh: '价格差异', en: 'Price Difference' },
  quantity: { zh: '数量差异', en: 'Quantity Difference' },
  tax: { zh: '税金差异', en: 'Tax Difference' },
  po_missing: { zh: 'PO缺失', en: 'Missing PO' },
  partial_delivery: { zh: '部分交付', en: 'Partial Delivery' },
}

const EXCEPTION_TYPE_LABELS = {
  price: { zh: '价格差异', en: 'Price Difference' },
  quantity: { zh: '数量差异', en: 'Quantity Difference' },
  tax: { zh: '税率差异', en: 'Tax Rate Difference' },
  po_missing: { zh: 'PO无效', en: 'Invalid PO' },
  low_confidence: { zh: '信心过低', en: 'Low Confidence' },
}

const ERROR_TYPE_LABELS = {
  api_timeout: { zh: 'API超时', en: 'API Timeout' },
  data_validation: { zh: '数据验证失败', en: 'Data Validation Failed' },
  network_error: { zh: '网络异常', en: 'Network Error' },
}

const SOA_DIFF_TYPE_LABELS = {
  amount_mismatch: { zh: '金额不一致', en: 'Amount Mismatch' },
  missing_invoice: { zh: '缺失发票', en: 'Missing Invoice' },
  paid_not_marked: { zh: '已付未标记', en: 'Paid Not Marked' },
}

const SERVICE_STATUS_LABELS = {
  normal: { zh: '正常', en: 'Normal' },
  degraded: { zh: '降级', en: 'Degraded' },
  error: { zh: '异常', en: 'Error' },
}

const DS_TYPE_LABELS = {
  email: { zh: '邮箱', en: 'Email' },
  sharepoint: { zh: 'SharePoint', en: 'SharePoint' },
  network_drive: { zh: '网络驱动器', en: 'Network Drive' },
  api: { zh: 'API', en: 'API' },
}

const REMINDER_METHOD_LABELS = {
  email: { zh: '邮件', en: 'Email' },
  notification: { zh: '通知', en: 'Notification' },
  both: { zh: '邮件+通知', en: 'Email + Notification' },
}

const SLA_STATUS_LABELS = {
  within: { zh: 'SLA内', en: 'Within SLA' },
  warning: { zh: '预警', en: 'Warning' },
  overdue: { zh: '超时', en: 'Overdue' },
  completed: { zh: '已完成', en: 'Completed' },
}

const REVIEW_STATUS_LABELS = {
  pending: { zh: '待处理', en: 'Pending' },
  learned: { zh: '已学习', en: 'Learned' },
  ignored: { zh: '已忽略', en: 'Ignored' },
}

const KV_STATUS_LABELS = {
  current: { zh: '当前版本', en: 'Current' },
  history: { zh: '历史版本', en: 'History' },
}

const TRAINING_STATUS_LABELS = {
  idle: { zh: '待开始', en: 'Idle' },
  training: { zh: '训练中', en: 'Training' },
  completed: { zh: '已完成', en: 'Completed' },
  failed: { zh: '失败', en: 'Failed' },
}

const CORRECTION_STATUS_LABELS = {
  pending: { zh: '待纠错', en: 'Pending' },
  corrected: { zh: '已修正', en: 'Corrected' },
}

const MATCH_STATUS_LABELS = {
  pending_review: { zh: '待审核', en: 'Pending Review' },
  reviewed: { zh: '已审核', en: 'Reviewed' },
}

const CURRENCY_LABELS = {
  VND: { zh: '越南盾', en: 'Vietnamese Dong' },
  THB: { zh: '泰铢', en: 'Thai Baht' },
  SGD: { zh: '新加坡元', en: 'Singapore Dollar' },
  KHR: { zh: '柬埔寨瑞尔', en: 'Cambodian Riel' },
  LAK: { zh: '老挝基普', en: 'Lao Kip' },
}

const TAX_LABELS = {
  8: { zh: 'GST 8%', en: 'GST 8%' },
  7: { zh: 'VAT 7%', en: 'VAT 7%' },
  10: { zh: 'VAT 10%', en: 'VAT 10%' },
  0: { zh: '无增值税', en: 'No VAT' },
}

const FREQUENCY_LABELS = {
  '5': { zh: '每5分钟', en: 'Every 5 min' },
  '10': { zh: '每10分钟', en: 'Every 10 min' },
  '15': { zh: '每15分钟', en: 'Every 15 min' },
  '30': { zh: '每30分钟', en: 'Every 30 min' },
}

const INVOICE_STATUS_LABELS = {
  posted: { zh: '已过账', en: 'Posted' },
  paid: { zh: '已付款', en: 'Paid' },
  rejected: { zh: '已拒绝', en: 'Rejected' },
  pending_approval: { zh: '待审批', en: 'Pending Approval' },
  pending_posting: { zh: '待过账', en: 'Pending Posting' },
  not_found: { zh: '未找到', en: 'Not Found' },
}

export function addMarketLabels(row) {
  const m = MARKET_LABELS[row.market]
  if (m) {
    row.marketLabelZh = m.zh
    row.marketLabelEn = m.en
  }
  return row
}

export function addStatusLabels(row) {
  const s = STATUS_LABELS[row.status]
  if (s) {
    row.statusLabelZh = s.zh
    row.statusLabelEn = s.en
  }
  return row
}

export function parseJsonField(row, field) {
  if (row[field] && typeof row[field] === 'string') {
    row[field] = JSON.parse(row[field])
  }
  return row
}

export function snakeToCamel(obj) {
  const result = {}
  for (const [key, value] of Object.entries(obj)) {
    const camelKey = key.replace(/_([a-z])/g, (_, c) => c.toUpperCase())
    result[camelKey] = value
  }
  return result
}

export function rowToCamel(row) {
  return snakeToCamel(row)
}

export {
  MARKET_LABELS, STATUS_LABELS, CLASSIFY_LABELS, MATCH_SCENE_LABELS,
  DIFF_TYPE_LABELS, EXCEPTION_TYPE_LABELS, ERROR_TYPE_LABELS,
  SOA_DIFF_TYPE_LABELS, SERVICE_STATUS_LABELS, DS_TYPE_LABELS,
  REMINDER_METHOD_LABELS, SLA_STATUS_LABELS, REVIEW_STATUS_LABELS,
  KV_STATUS_LABELS, TRAINING_STATUS_LABELS, CORRECTION_STATUS_LABELS,
  MATCH_STATUS_LABELS, CURRENCY_LABELS, TAX_LABELS, FREQUENCY_LABELS,
  INVOICE_STATUS_LABELS,
}
