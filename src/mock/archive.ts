import type { ArchiveInvoice, AuditLog } from '@/types'

export const archiveInvoicesData: ArchiveInvoice[] = [
  { id: 'arc-001', invoiceNo: 'INV-2026-0425-001', supplierName: 'MAXX COFFEE VIỆT NAM', supplierNameEn: 'MAXX COFFEE VIETNAM', amount: 125000000, currency: 'VND', status: 'posted', statusLabelZh: '已过账', statusLabelEn: 'Posted', invoiceDate: '2026-04-25', postedDate: '2026-04-26', paidDate: '', market: 'vn', marketLabelZh: '越南', marketLabelEn: 'Vietnam' },
  { id: 'arc-002', invoiceNo: 'INV-2026-0424-002', supplierName: 'THAI FOOD SUPPLY CO.', supplierNameEn: 'THAI FOOD SUPPLY CO.', amount: 45800, currency: 'THB', status: 'paid', statusLabelZh: '已付款', statusLabelEn: 'Paid', invoiceDate: '2026-04-24', postedDate: '2026-04-25', paidDate: '2026-04-26', market: 'th', marketLabelZh: '泰国', marketLabelEn: 'Thailand' },
  { id: 'arc-003', invoiceNo: 'INV-2026-0423-003', supplierName: 'SG OFFICE SOLUTIONS', supplierNameEn: 'SG OFFICE SOLUTIONS', amount: 3250.5, currency: 'SGD', status: 'posted', statusLabelZh: '已过账', statusLabelEn: 'Posted', invoiceDate: '2026-04-23', postedDate: '2026-04-24', paidDate: '', market: 'sg', marketLabelZh: '新加坡', marketLabelEn: 'Singapore' },
  { id: 'arc-004', invoiceNo: 'INV-2026-0422-004', supplierName: 'CAMBODIA RICE TRADING', supplierNameEn: 'CAMBODIA RICE TRADING', amount: 8900000, currency: 'KHR', status: 'rejected', statusLabelZh: '已拒绝', statusLabelEn: 'Rejected', invoiceDate: '2026-04-22', postedDate: '', paidDate: '', market: 'kh', marketLabelZh: '柬埔寨', marketLabelEn: 'Cambodia' },
  { id: 'arc-005', invoiceNo: 'INV-2026-0421-005', supplierName: 'LAOS LOGISTICS CO.', supplierNameEn: 'LAOS LOGISTICS CO.', amount: 15600000, currency: 'LAK', status: 'paid', statusLabelZh: '已付款', statusLabelEn: 'Paid', invoiceDate: '2026-04-21', postedDate: '2026-04-22', paidDate: '2026-04-25', market: 'la', marketLabelZh: '老挝', marketLabelEn: 'Laos' },
  { id: 'arc-006', invoiceNo: 'INV-2026-0420-006', supplierName: 'MAXX COFFEE VIỆT NAM', supplierNameEn: 'MAXX COFFEE VIETNAM', amount: 67800000, currency: 'VND', status: 'posted', statusLabelZh: '已过账', statusLabelEn: 'Posted', invoiceDate: '2026-04-20', postedDate: '2026-04-21', paidDate: '', market: 'vn', marketLabelZh: '越南', marketLabelEn: 'Vietnam' },
  { id: 'arc-007', invoiceNo: 'INV-2026-0419-007', supplierName: 'THAI FOOD SUPPLY CO.', supplierNameEn: 'THAI FOOD SUPPLY CO.', amount: 23400, currency: 'THB', status: 'paid', statusLabelZh: '已付款', statusLabelEn: 'Paid', invoiceDate: '2026-04-19', postedDate: '2026-04-20', paidDate: '2026-04-24', market: 'th', marketLabelZh: '泰国', marketLabelEn: 'Thailand' },
  { id: 'arc-008', invoiceNo: 'INV-2026-0418-008', supplierName: 'SG OFFICE SOLUTIONS', supplierNameEn: 'SG OFFICE SOLUTIONS', amount: 8920, currency: 'SGD', status: 'posted', statusLabelZh: '已过账', statusLabelEn: 'Posted', invoiceDate: '2026-04-18', postedDate: '2026-04-19', paidDate: '', market: 'sg', marketLabelZh: '新加坡', marketLabelEn: 'Singapore' },
  { id: 'arc-009', invoiceNo: 'INV-2026-0417-009', supplierName: 'CAMBODIA RICE TRADING', supplierNameEn: 'CAMBODIA RICE TRADING', amount: 56700000, currency: 'KHR', status: 'paid', statusLabelZh: '已付款', statusLabelEn: 'Paid', invoiceDate: '2026-04-17', postedDate: '2026-04-18', paidDate: '2026-04-23', market: 'kh', marketLabelZh: '柬埔寨', marketLabelEn: 'Cambodia' },
  { id: 'arc-010', invoiceNo: 'INV-2026-0416-010', supplierName: 'LAOS LOGISTICS CO.', supplierNameEn: 'LAOS LOGISTICS CO.', amount: 24000000, currency: 'LAK', status: 'posted', statusLabelZh: '已过账', statusLabelEn: 'Posted', invoiceDate: '2026-04-16', postedDate: '2026-04-17', paidDate: '', market: 'la', marketLabelZh: '老挝', marketLabelEn: 'Laos' },
]

export const reportKpiData = [
  { id: 'kpi-1', labelZh: '本月处理量', labelEn: 'Monthly Processed', value: 156, unit: '笔', trend: 12.5 },
  { id: 'kpi-2', labelZh: '本月收到量', labelEn: 'Monthly Received', value: 168, unit: '笔', trend: 8.3 },
  { id: 'kpi-3', labelZh: '平均处理天数', labelEn: 'Avg Processing Days', value: 2.3, unit: '天', trend: -0.5 },
  { id: 'kpi-4', labelZh: '异常率', labelEn: 'Exception Rate', value: 4.8, unit: '%', trend: -1.2 },
  { id: 'kpi-5', labelZh: '自动匹配率', labelEn: 'Auto Match Rate', value: 72.3, unit: '%', trend: 3.1 },
  { id: 'kpi-6', labelZh: 'D365过账成功率', labelEn: 'D365 Post Rate', value: 96.2, unit: '%', trend: 0.8 },
  { id: 'kpi-7', labelZh: 'OCR准确率', labelEn: 'OCR Accuracy', value: 89.5, unit: '%', trend: 2.4 },
]

export const monthlyDetailData = [
  { month: '2026年01月', received: 142, processed: 138, posted: 130, rate: 97.2, exceptions: 6, avgDays: 2.8, ocrRate: 85.2 },
  { month: '2026年02月', received: 128, processed: 125, posted: 120, rate: 97.7, exceptions: 4, avgDays: 2.5, ocrRate: 86.8 },
  { month: '2026年03月', received: 155, processed: 150, posted: 145, rate: 96.8, exceptions: 8, avgDays: 2.6, ocrRate: 87.5 },
  { month: '2026年04月', received: 168, processed: 156, posted: 148, rate: 92.9, exceptions: 7, avgDays: 2.3, ocrRate: 89.5 },
]

export const auditLogsData: AuditLog[] = [
  { id: 'log-001', timestamp: '2026-04-26 16:45:22', userZh: '张明', userEn: 'Zhang Ming', actionType: 'approve', actionTypeLabelZh: '审批', actionTypeLabelEn: 'Approve', objectType: 'invoice', objectTypeLabelZh: '发票', objectTypeLabelEn: 'Invoice', objectId: 'INV-2026-0426-015', detail: '批准价格差异异常，备注：供应商调价通知延迟', detailEn: 'Approved price diff exception, remark: supplier price notice delayed', ipAddress: '192.168.1.101' },
  { id: 'log-002', timestamp: '2026-04-26 15:30:18', userZh: '李华', userEn: 'Li Hua', actionType: 'modify', actionTypeLabelZh: '修改', actionTypeLabelEn: 'Modify', objectType: 'invoice', objectTypeLabelZh: '发票', objectTypeLabelEn: 'Invoice', objectId: 'INV-2026-0426-006', detail: '修正OCR提取字段：金额 67,800,000→67,500,000 VND', detailEn: 'Corrected OCR field: amount 67,800,000→67,500,000 VND', ipAddress: '192.168.1.102' },
  { id: 'log-003', timestamp: '2026-04-26 14:20:05', userZh: '系统', userEn: 'System', actionType: 'classify', actionTypeLabelZh: 'AI分类', actionTypeLabelEn: 'AI Classify', objectType: 'invoice', objectTypeLabelZh: '发票', objectTypeLabelEn: 'Invoice', objectId: 'INV-2026-0426-001', detail: 'AI自动分类为PO发票，置信度72%', detailEn: 'AI auto-classified as PO invoice, confidence 72%', ipAddress: '10.0.0.1' },
  { id: 'log-004', timestamp: '2026-04-26 13:15:44', userZh: '王芳', userEn: 'Wang Fang', actionType: 'reject', actionTypeLabelZh: '拒绝', actionTypeLabelEn: 'Reject', objectType: 'invoice', objectTypeLabelZh: '发票', objectTypeLabelEn: 'Invoice', objectId: 'INV-2026-0422-004', detail: '拒绝发票，原因：供应商信息与PO不匹配', detailEn: 'Rejected invoice, reason: supplier info mismatch with PO', ipAddress: '192.168.1.103' },
  { id: 'log-005', timestamp: '2026-04-26 11:08:33', userZh: '系统', userEn: 'System', actionType: 'post', actionTypeLabelZh: '过账', actionTypeLabelEn: 'Post', objectType: 'invoice', objectTypeLabelZh: '发票', objectTypeLabelEn: 'Invoice', objectId: 'INV-2026-0425-001', detail: 'D365过账成功，凭证号JV-2026-0426-089', detailEn: 'D365 posting success, voucher JV-2026-0426-089', ipAddress: '10.0.0.1' },
  { id: 'log-006', timestamp: '2026-04-26 10:45:12', userZh: '张明', userEn: 'Zhang Ming', actionType: 'export', actionTypeLabelZh: '导出', actionTypeLabelEn: 'Export', objectType: 'report', objectTypeLabelZh: '报表', objectTypeLabelEn: 'Report', objectId: 'RPT-2026-04', detail: '导出4月份发票处理监控报表Excel', detailEn: 'Exported April invoice processing report Excel', ipAddress: '192.168.1.101' },
  { id: 'log-007', timestamp: '2026-04-26 09:30:00', userZh: '系统', userEn: 'System', actionType: 'sync', actionTypeLabelZh: '同步', actionTypeLabelEn: 'Sync', objectType: 'supplier', objectTypeLabelZh: '供应商', objectTypeLabelEn: 'Supplier', objectId: 'D365-SYNC-0426', detail: '从D365同步供应商主数据，新增3条，更新12条', detailEn: 'Synced supplier master data from D365, 3 new, 12 updated', ipAddress: '10.0.0.1' },
  { id: 'log-008', timestamp: '2026-04-26 08:15:28', userZh: '张明', userEn: 'Zhang Ming', actionType: 'login', actionTypeLabelZh: '登录', actionTypeLabelEn: 'Login', objectType: 'system', objectTypeLabelZh: '系统', objectTypeLabelEn: 'System', objectId: '-', detail: '用户登录系统', detailEn: 'User logged in', ipAddress: '192.168.1.101' },
]

export const archiveStatusStyleMap: Record<string, string> = {
  pending_classify: 'bg-blue-50 text-blue-600',
  pending_correction: 'bg-amber-50 text-amber-600',
  pending_match: 'bg-primary/8 text-primary',
  pending_approval: 'bg-red-50 text-red-600',
  pending_posting: 'bg-green-50 text-green-600',
  posted: 'bg-emerald-50 text-emerald-600',
  rejected: 'bg-gray-100 text-gray-500',
  paid: 'bg-teal-50 text-teal-600',
  exception: 'bg-orange-50 text-orange-600',
  completed: 'bg-emerald-50 text-emerald-600',
}

export const auditActionStyleMap: Record<string, string> = {
  login: 'bg-gray-100 text-gray-600',
  classify: 'bg-purple-50 text-purple-600',
  modify: 'bg-amber-50 text-amber-600',
  approve: 'bg-green-50 text-green-600',
  reject: 'bg-red-50 text-red-600',
  post: 'bg-blue-50 text-blue-600',
  export: 'bg-teal-50 text-teal-600',
  sync: 'bg-indigo-50 text-indigo-600',
}

export const exceptionAnalysisData = {
  byType: [
    { nameZh: '价格差异', nameEn: 'Price Diff', value: 35, color: '#B01F33' },
    { nameZh: '数量差异', nameEn: 'Qty Diff', value: 25, color: '#E85D75' },
    { nameZh: 'PO无效', nameEn: 'Invalid PO', value: 18, color: '#F5A623' },
    { nameZh: '税率差异', nameEn: 'Tax Diff', value: 12, color: '#7B61FF' },
    { nameZh: '信心过低', nameEn: 'Low Confidence', value: 10, color: '#3498DB' },
  ],
  trend: [
    { month: '1月', price: 8, quantity: 5, invalid: 4, tax: 3, confidence: 2 },
    { month: '2月', price: 6, quantity: 4, invalid: 3, tax: 2, confidence: 3 },
    { month: '3月', price: 10, quantity: 7, invalid: 5, tax: 4, confidence: 2 },
    { month: '4月', price: 7, quantity: 5, invalid: 3, tax: 2, confidence: 3 },
  ],
  byDept: [
    { deptZh: '采购部', deptEn: 'Procurement', count: 28 },
    { deptZh: 'AP组', deptEn: 'AP Team', count: 22 },
    { deptZh: '税务/财务', deptEn: 'Tax/Finance', count: 15 },
    { deptZh: '人工纠错', deptEn: 'Manual Correction', count: 10 },
  ],
  sla: { target: 95, current: 92.3, withinSla: 48, total: 52 },
}

export const unpaidPoData = {
  kpis: [
    { id: 'up-1', labelZh: '未付款PO总额', labelEn: 'Total Unpaid', value: 'SGD 285,600', trend: -5.2 },
    { id: 'up-2', labelZh: '逾期PO数量', labelEn: 'Overdue POs', value: '12', trend: 2 },
    { id: 'up-3', labelZh: '平均账龄', labelEn: 'Avg Aging', value: '23天', trend: 3.5 },
    { id: 'up-4', labelZh: '高风险占比', labelEn: 'High Risk %', value: '18%', trend: -1.8 },
  ],
  aging: [
    { rangeZh: '0-30天', rangeEn: '0-30 days', value: 45, color: '#00b42a' },
    { rangeZh: '31-60天', rangeEn: '31-60 days', value: 28, color: '#3498DB' },
    { rangeZh: '61-90天', rangeEn: '61-90 days', value: 15, color: '#F5A623' },
    { rangeZh: '90天以上', rangeEn: '90+ days', value: 12, color: '#B01F33' },
  ],
  agingTrend: [
    { month: '1月', d0_30: 40, d31_60: 25, d61_90: 12, d90plus: 8 },
    { month: '2月', d0_30: 38, d31_60: 22, d61_90: 14, d90plus: 10 },
    { month: '3月', d0_30: 42, d31_60: 26, d61_90: 10, d90plus: 9 },
    { month: '4月', d0_30: 45, d31_60: 28, d61_90: 15, d90plus: 12 },
  ],
  riskList: [
    { poNo: 'PO-2026-0456', supplierZh: '越南咖啡豆供应商', supplierEn: 'Vietnam Coffee Beans', amount: 125000, currency: 'VND', agingDays: 95, riskLevel: 'high' },
    { poNo: 'PO-2026-0389', supplierZh: '泰国食品供应公司', supplierEn: 'Thai Food Supply', amount: 89500, currency: 'THB', agingDays: 78, riskLevel: 'high' },
    { poNo: 'PO-2026-0412', supplierZh: '新加坡包装材料公司', supplierEn: 'SG Packaging Materials', amount: 12600, currency: 'SGD', agingDays: 62, riskLevel: 'medium' },
    { poNo: 'PO-2026-0478', supplierZh: '柬埔寨农产品公司', supplierEn: 'Cambodia Agri Products', amount: 4500000, currency: 'KHR', agingDays: 55, riskLevel: 'medium' },
    { poNo: 'PO-2026-0501', supplierZh: '老挝茶叶供应商', supplierEn: 'Laos Tea Suppliers', amount: 8900000, currency: 'LAK', agingDays: 42, riskLevel: 'low' },
  ],
}

export const soaReportData = {
  summary: [
    { id: 'soa-s1', labelZh: '已对账供应商', labelEn: 'Reconciled', value: 18, total: 24, color: '#00b42a' },
    { id: 'soa-s2', labelZh: '存在差异', labelEn: 'Has Difference', value: 4, total: 24, color: '#F5A623' },
    { id: 'soa-s3', labelZh: '缺失发票', labelEn: 'Missing Invoices', value: 2, total: 24, color: '#B01F33' },
  ],
  diffTypes: [
    { nameZh: '金额差异', nameEn: 'Amount Diff', value: 8, color: '#B01F33' },
    { nameZh: '缺失发票', nameEn: 'Missing Invoice', value: 5, color: '#F5A623' },
    { nameZh: '未标记付款', nameEn: 'Unmarked Payment', value: 3, color: '#3498DB' },
  ],
  trend: [
    { month: '1月', matched: 15, diff: 5, missing: 2 },
    { month: '2月', matched: 18, diff: 3, missing: 1 },
    { month: '3月', matched: 16, diff: 6, missing: 3 },
    { month: '4月', matched: 18, diff: 4, missing: 2 },
  ],
  details: [
    { supplierZh: '越南咖啡豆供应商', supplierEn: 'Vietnam Coffee Beans', period: '2026-Q1', systemTotal: 'VND 312,500,000', soaTotal: 'VND 310,800,000', diff: 'VND 1,700,000', status: 'has_diff' },
    { supplierZh: '泰国食品供应公司', supplierEn: 'Thai Food Supply', period: '2026-Q1', systemTotal: 'THB 156,200', soaTotal: 'THB 156,200', diff: 'THB 0', status: 'matched' },
    { supplierZh: '新加坡包装材料公司', supplierEn: 'SG Packaging Materials', period: '2026-Q1', systemTotal: 'SGD 28,450', soaTotal: 'SGD 29,100', diff: 'SGD 650', status: 'has_diff' },
    { supplierZh: '柬埔寨农产品公司', supplierEn: 'Cambodia Agri Products', period: '2026-Q1', systemTotal: 'KHR 45,200,000', soaTotal: '-', diff: '-', status: 'missing' },
    { supplierZh: '老挝茶叶供应商', supplierEn: 'Laos Tea Suppliers', period: '2026-Q1', systemTotal: 'LAK 78,500,000', soaTotal: 'LAK 78,500,000', diff: 'LAK 0', status: 'matched' },
  ],
}
