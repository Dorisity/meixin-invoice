import type { ReviewRecord, KnowledgeVersion, TrainingJob, ChatMessage } from '@/types'

export const reviewRecordsData: ReviewRecord[] = [
  { id: 'rr-001', invoiceNo: 'INV-2026-0426-001', fieldNameZh: '发票日期', fieldNameEn: 'Invoice Date', ocrOriginal: '2026/04/25', manualCorrection: '25/04/2026', correctedByZh: '张明', correctedByEn: 'Zhang Ming', correctedAt: '2026-04-26 09:15', status: 'pending', statusLabelZh: '待学习', statusLabelEn: 'Pending', supplierNameZh: '越南咖啡豆供应商', supplierNameEn: 'Vietnam Coffee Beans' },
  { id: 'rr-002', invoiceNo: 'INV-2026-0426-003', fieldNameZh: '金额', fieldNameEn: 'Amount', ocrOriginal: '67,800,000', manualCorrection: '67,500,000', correctedByZh: '李华', correctedByEn: 'Li Hua', correctedAt: '2026-04-26 10:30', status: 'pending', statusLabelZh: '待学习', statusLabelEn: 'Pending', supplierNameZh: '越南速溶咖啡公司', supplierNameEn: 'Vietnam Instant Coffee' },
  { id: 'rr-003', invoiceNo: 'INV-2026-0425-005', fieldNameZh: '税号', fieldNameEn: 'Tax ID', ocrOriginal: '0101234567', manualCorrection: '0101234567-8', correctedByZh: '张明', correctedByEn: 'Zhang Ming', correctedAt: '2026-04-25 14:20', status: 'learned', statusLabelZh: '已学习', statusLabelEn: 'Learned', supplierNameZh: '越南咖啡豆供应商', supplierNameEn: 'Vietnam Coffee Beans' },
  { id: 'rr-004', invoiceNo: 'INV-2026-0425-008', fieldNameZh: '供应商名称', fieldNameEn: 'Supplier Name', ocrOriginal: 'THAI FOOD SUPPLY', manualCorrection: 'THAI FOOD SUPPLY CO., LTD', correctedByZh: '颂萨', correctedByEn: 'Somsak K.', correctedAt: '2026-04-25 16:45', status: 'pending', statusLabelZh: '待学习', statusLabelEn: 'Pending', supplierNameZh: '泰国食品供应公司', supplierNameEn: 'Thai Food Supply' },
  { id: 'rr-005', invoiceNo: 'INV-2026-0424-012', fieldNameZh: '税率', fieldNameEn: 'Tax Rate', ocrOriginal: '7%', manualCorrection: '10%', correctedByZh: '阮文', correctedByEn: 'Nguyen Van', correctedAt: '2026-04-24 11:00', status: 'ignored', statusLabelZh: '已忽略', statusLabelEn: 'Ignored', supplierNameZh: '越南咖啡豆供应商', supplierNameEn: 'Vietnam Coffee Beans' },
  { id: 'rr-006', invoiceNo: 'INV-2026-0424-015', fieldNameZh: 'PO号', fieldNameEn: 'PO No.', ocrOriginal: 'PO-2026-038', manualCorrection: 'PO-2026-0389', correctedByZh: '陈辉', correctedByEn: 'Chen Hui', correctedAt: '2026-04-24 13:30', status: 'pending', statusLabelZh: '待学习', statusLabelEn: 'Pending', supplierNameZh: '泰国乳制品供应商', supplierNameEn: 'Thai Dairy Products' },
  { id: 'rr-007', invoiceNo: 'INV-2026-0423-020', fieldNameZh: '金额', fieldNameEn: 'Amount', ocrOriginal: '3,250.00', manualCorrection: '3,250.50', correctedByZh: '李文', correctedByEn: 'Li Wen', correctedAt: '2026-04-23 15:10', status: 'learned', statusLabelZh: '已学习', statusLabelEn: 'Learned', supplierNameZh: '新加坡包装材料公司', supplierNameEn: 'SG Packaging Materials' },
  { id: 'rr-008', invoiceNo: 'INV-2026-0422-025', fieldNameZh: '发票日期', fieldNameEn: 'Invoice Date', ocrOriginal: '22-04-2026', manualCorrection: '22/04/2026', correctedByZh: '张明', correctedByEn: 'Zhang Ming', correctedAt: '2026-04-22 09:45', status: 'pending', statusLabelZh: '待学习', statusLabelEn: 'Pending', supplierNameZh: '柬埔寨农产品公司', supplierNameEn: 'Cambodia Agri Products' },
  { id: 'rr-009', invoiceNo: 'INV-2026-0421-030', fieldNameZh: '单价', fieldNameEn: 'Unit Price', ocrOriginal: '125,000', manualCorrection: '128,000', correctedByZh: '阮文', correctedByEn: 'Nguyen Van', correctedAt: '2026-04-21 14:00', status: 'pending', statusLabelZh: '待学习', statusLabelEn: 'Pending', supplierNameZh: '越南咖啡豆供应商', supplierNameEn: 'Vietnam Coffee Beans' },
  { id: 'rr-010', invoiceNo: 'INV-2026-0420-035', fieldNameZh: '数量', fieldNameEn: 'Quantity', ocrOriginal: '100', manualCorrection: '1000', correctedByZh: '陈辉', correctedByEn: 'Chen Hui', correctedAt: '2026-04-20 16:30', status: 'ignored', statusLabelZh: '已忽略', statusLabelEn: 'Ignored', supplierNameZh: '老挝茶叶供应商', supplierNameEn: 'Laos Tea Suppliers' },
]

export const knowledgeVersionsData: KnowledgeVersion[] = [
  {
    id: 'kv-001', version: 'v2.3.0', releasedAt: '2026-04-20 14:30', sampleCount: 1250, accuracy: 91.2, releasedByZh: 'AI训练员', releasedByEn: 'AI Trainer', status: 'current', statusLabelZh: '当前使用', statusLabelEn: 'Current',
    sampleBreakdown: [
      { sourceZh: '越南发票', sourceEn: 'Vietnam Invoices', count: 520 },
      { sourceZh: '泰国发票', sourceEn: 'Thailand Invoices', count: 380 },
      { sourceZh: '新加坡发票', sourceEn: 'Singapore Invoices', count: 250 },
      { sourceZh: '其他市场', sourceEn: 'Other Markets', count: 100 },
    ],
    accuracyDetails: [
      { fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 96.5 },
      { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 93.8 },
      { fieldZh: '金额', fieldEn: 'Amount', rate: 89.2 },
      { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 88.5 },
      { fieldZh: '税号', fieldEn: 'Tax ID', rate: 92.1 },
    ],
  },
  {
    id: 'kv-002', version: 'v2.2.0', releasedAt: '2026-03-15 10:00', sampleCount: 980, accuracy: 89.5, releasedByZh: 'AI训练员', releasedByEn: 'AI Trainer', status: 'history', statusLabelZh: '历史版本', statusLabelEn: 'History',
    sampleBreakdown: [
      { sourceZh: '越南发票', sourceEn: 'Vietnam Invoices', count: 420 },
      { sourceZh: '泰国发票', sourceEn: 'Thailand Invoices', count: 300 },
      { sourceZh: '新加坡发票', sourceEn: 'Singapore Invoices', count: 180 },
      { sourceZh: '其他市场', sourceEn: 'Other Markets', count: 80 },
    ],
    accuracyDetails: [
      { fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 95.0 },
      { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 91.2 },
      { fieldZh: '金额', fieldEn: 'Amount', rate: 87.0 },
      { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 86.3 },
      { fieldZh: '税号', fieldEn: 'Tax ID', rate: 90.8 },
    ],
  },
  {
    id: 'kv-003', version: 'v2.1.0', releasedAt: '2026-02-10 16:00', sampleCount: 750, accuracy: 87.8, releasedByZh: '系统管理员', releasedByEn: 'System Admin', status: 'history', statusLabelZh: '历史版本', statusLabelEn: 'History',
    sampleBreakdown: [
      { sourceZh: '越南发票', sourceEn: 'Vietnam Invoices', count: 350 },
      { sourceZh: '泰国发票', sourceEn: 'Thailand Invoices', count: 220 },
      { sourceZh: '新加坡发票', sourceEn: 'Singapore Invoices', count: 130 },
      { sourceZh: '其他市场', sourceEn: 'Other Markets', count: 50 },
    ],
    accuracyDetails: [
      { fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 93.5 },
      { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 89.0 },
      { fieldZh: '金额', fieldEn: 'Amount', rate: 85.2 },
      { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 84.0 },
      { fieldZh: '税号', fieldEn: 'Tax ID', rate: 88.5 },
    ],
  },
  {
    id: 'kv-004', version: 'v2.0.0', releasedAt: '2026-01-05 09:00', sampleCount: 500, accuracy: 85.2, releasedByZh: '系统管理员', releasedByEn: 'System Admin', status: 'history', statusLabelZh: '历史版本', statusLabelEn: 'History',
    sampleBreakdown: [
      { sourceZh: '越南发票', sourceEn: 'Vietnam Invoices', count: 250 },
      { sourceZh: '泰国发票', sourceEn: 'Thailand Invoices', count: 150 },
      { sourceZh: '新加坡发票', sourceEn: 'Singapore Invoices', count: 80 },
      { sourceZh: '其他市场', sourceEn: 'Other Markets', count: 20 },
    ],
    accuracyDetails: [
      { fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 91.0 },
      { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 86.5 },
      { fieldZh: '金额', fieldEn: 'Amount', rate: 82.0 },
      { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 80.5 },
      { fieldZh: '税号', fieldEn: 'Tax ID', rate: 85.0 },
    ],
  },
]

export const trainingJobData: TrainingJob = {
  id: 'tj-001',
  datasetZh: '待复核修正记录',
  datasetEn: 'Review Records',
  status: 'idle',
  statusLabelZh: '待开始',
  statusLabelEn: 'Idle',
  progress: 0,
  oldAccuracy: 91.2,
  newAccuracy: null,
  startedAt: null,
  completedAt: null,
  sampleCount: 156,
}

export const chatHistoryData: ChatMessage[] = [
  {
    id: 'chat-001', role: 'user', contentZh: '创建一个规则：当越南市场发票金额超过5000万VND时，自动路由到AP组审批', contentEn: 'Create a rule: when Vietnam market invoice amount exceeds 50M VND, auto-route to AP team for approval', timestamp: '2026-04-26 10:00',
  },
  {
    id: 'chat-002', role: 'assistant', contentZh: '已生成异常路由规则配置：\n- 异常类型：金额超限\n- 条件：市场=越南 AND 金额>50,000,000 VND\n- 目标队列：AP组\n- 需要审批：是', contentEn: 'Generated exception routing rule:\n- Type: Amount Exceeded\n- Condition: Market=Vietnam AND Amount>50,000,000 VND\n- Target: AP Team\n- Requires Approval: Yes', timestamp: '2026-04-26 10:01',
    configPreview: JSON.stringify({ type: 'amount_exceeded', condition: { market: 'vn', amountThreshold: 50000000, currency: 'VND' }, targetQueue: 'ap_team', requiresApproval: true }, null, 2),
  },
  {
    id: 'chat-003', role: 'user', contentZh: '修改匹配规则：新加坡市场的价格容差从5%调整为3%', contentEn: 'Modify matching rule: adjust Singapore price tolerance from 5% to 3%', timestamp: '2026-04-26 10:15',
  },
  {
    id: 'chat-004', role: 'assistant', contentZh: '已生成匹配规则修改配置：\n- 市场：新加坡\n- 字段：价格容差\n- 原值：5%\n- 新值：3%\n\n请确认是否应用此修改。', contentEn: 'Generated matching rule modification:\n- Market: Singapore\n- Field: Price Tolerance\n- Old: 5%\n- New: 3%\n\nPlease confirm to apply.', timestamp: '2026-04-26 10:16',
    configPreview: JSON.stringify({ market: 'sg', field: 'priceTolerance', oldValue: 5, newValue: 3 }, null, 2),
  },
]
