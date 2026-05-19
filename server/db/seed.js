import { initDb, closeDb, runRun, runQuery, runGet, saveDb } from './index.js'
import { createTables } from './schema.js'

const db = await initDb()
createTables()

function seedSuppliers() {
  const data = [
    ['sup-001', 'VN-001', '越南供应商A', 'Vietnam Supplier A', 'VN-TAX-001234', '越供A', 'tpl-001', '越南增值税发票', 'Vietnam VAT Invoice', 'active', '2026-04-26 08:00', 'vn'],
    ['sup-002', 'TH-001', '泰国供应商B', 'Thailand Supplier B', 'TH-VAT-567890', '泰供B', 'tpl-002', '泰国税务发票', 'Thailand Tax Invoice', 'active', '2026-04-26 08:00', 'th'],
    ['sup-003', 'SG-001', '新加坡供应商C', 'Singapore Supplier C', 'SG-GST-M1234567A', '新供C', 'tpl-003', '新加坡GST发票', 'Singapore GST Invoice', 'active', '2026-04-26 08:00', 'sg'],
    ['sup-004', 'KH-001', '柬埔寨供应商D', 'Cambodia Supplier D', 'KH-TIN-987654', '柬供D', null, null, null, 'active', '2026-04-26 08:00', 'kh'],
    ['sup-005', 'LA-001', '老挝供应商E', 'Laos Supplier E', 'LA-TAX-445566', '老供E', null, null, null, 'active', '2026-04-25 08:00', 'la'],
    ['sup-006', 'VN-002', '越南供应商F', 'Vietnam Supplier F', 'VN-TAX-789012', '越供F', 'tpl-001', '越南增值税发票', 'Vietnam VAT Invoice', 'active', '2026-04-25 08:00', 'vn'],
    ['sup-007', 'TH-002', '泰国供应商G', 'Thailand Supplier G', 'TH-VAT-334455', '泰供G', null, null, null, 'inactive', '2026-04-24 08:00', 'th'],
    ['sup-008', 'SG-002', '新加坡供应商H', 'Singapore Supplier H', 'SG-GST-M9876543B', '新供H', null, null, null, 'inactive', '2026-04-24 08:00', 'sg'],
    ['sup-009', 'VN-003', '越南供应商I', 'Vietnam Supplier I', 'VN-TAX-556677', '越供I', 'tpl-001', '越南增值税发票', 'Vietnam VAT Invoice', 'active', '2026-04-23 08:00', 'vn'],
    ['sup-010', 'TH-003', '泰国供应商J', 'Thailand Supplier J', 'TH-VAT-112233', '泰供J', 'tpl-002', '泰国税务发票', 'Thailand Tax Invoice', 'active', '2026-04-22 08:00', 'th'],
    ['sup-011', 'SG-003', '新加坡供应商K', 'Singapore Supplier K', 'SG-GST-M5544332C', '新供K', 'tpl-003', '新加坡GST发票', 'Singapore GST Invoice', 'active', '2026-04-21 08:00', 'sg'],
    ['sup-012', 'KH-002', '柬埔寨供应商L', 'Cambodia Supplier L', 'KH-TIN-778899', '柬供L', null, null, null, 'active', '2026-04-20 08:00', 'kh'],
  ]
  for (const r of data) {
    runRun('INSERT OR IGNORE INTO suppliers (id,code,name_zh,name_en,tax_id,alias,template_id,template_name_zh,template_name_en,status,last_sync_at,market) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)', r)
  }
}

function seedTemplates() {
  const templates = [
    ['tpl-001', '越南增值税发票', 'Vietnam VAT Invoice', null, null, null, 'v2.1', '2026-04-20'],
    ['tpl-002', '泰国税务发票', 'Thailand Tax Invoice', null, null, null, 'v1.3', '2026-04-18'],
    ['tpl-003', '新加坡GST发票', 'Singapore GST Invoice', null, null, null, 'v1.0', '2026-04-15'],
  ]
  for (const t of templates) {
    runRun('INSERT OR IGNORE INTO invoice_templates (id,name_zh,name_en,supplier_id,supplier_name_zh,supplier_name_en,version,updated_at) VALUES (?,?,?,?,?,?,?,?)', t)
  }
  const mappings = {
    'tpl-001': [
      ['发票号码', 'Invoice No.', '发票编号', 'Invoice Number'],
      ['发票日期', 'Invoice Date', '开票日期', 'Billing Date'],
      ['金额', 'Amount', '含税金额', 'Amount incl. Tax'],
      ['税额', 'Tax Amount', '增值税额', 'VAT Amount'],
      ['供应商名称', 'Supplier Name', '卖方名称', 'Seller Name'],
      ['供应商税号', 'Supplier Tax ID', '卖方税号', 'Seller Tax ID'],
    ],
    'tpl-002': [
      ['发票号码', 'Invoice No.', '发票编号', 'Invoice Number'],
      ['发票日期', 'Invoice Date', '开票日期', 'Billing Date'],
      ['金额', 'Amount', '含税金额', 'Amount incl. Tax'],
      ['税额', 'Tax Amount', '增值税额', 'VAT Amount'],
      ['供应商名称', 'Supplier Name', '卖方名称', 'Seller Name'],
      ['供应商税号', 'Supplier Tax ID', '卖方税号', 'Seller Tax ID'],
    ],
    'tpl-003': [
      ['发票号码', 'Invoice No.', '发票编号', 'Invoice Number'],
      ['发票日期', 'Invoice Date', '开票日期', 'Billing Date'],
      ['金额', 'Amount', '含税金额', 'Amount incl. Tax'],
      ['GST金额', 'GST Amount', '消费税额', 'GST Amount'],
      ['供应商名称', 'Supplier Name', '卖方名称', 'Seller Name'],
      ['GST注册号', 'GST Reg No.', '卖方税号', 'Seller Tax ID'],
    ],
  }
  for (const [tplId, fields] of Object.entries(mappings)) {
    for (const f of fields) {
      runRun('INSERT INTO template_field_mappings (template_id,invoice_field_zh,invoice_field_en,system_field_zh,system_field_en) VALUES (?,?,?,?,?)', [tplId, ...f])
    }
  }
}

function seedInvoices() {
  const invoices = [
    { id: 'inv-001', invoiceNo: 'INV-2026-0425-001', supplierName: '越南供应商A', supplierNameEn: 'Vietnam Supplier A', amount: 125000000, currency: 'VND', status: 'pending_match', invoiceDate: '2026-04-25', submittedAt: '2026-04-26 09:15', taxAmount: 12500000, supplierTaxId: 'VN-TAX-001234', poNo: 'PO-2026-0089', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 92, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0425-001', confidence: 95 }, { fieldZh: '金额', fieldEn: 'Amount', value: '125000000', confidence: 88 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', value: '越南供应商A', confidence: 93 }]), matchScene: 'one_to_one', grnNo: 'GRN-2026-0089', differenceTypes: JSON.stringify(['price']), differenceSummary: '价格差异：PO单价 12,000 VND vs 发票单价 12,500 VND', matchStatus: 'pending_review' },
    { id: 'inv-002', invoiceNo: 'INV-2026-0425-002', supplierName: '泰国供应商B', supplierNameEn: 'Thailand Supplier B', amount: 45800, currency: 'THB', status: 'pending_correction', invoiceDate: '2026-04-24', submittedAt: '2026-04-26 09:30', taxAmount: 3206, supplierTaxId: 'TH-VAT-567890', poNo: 'PO-2026-0092', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 82, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0425-002', confidence: 91 }, { fieldZh: '金额', fieldEn: 'Amount', value: '45800', confidence: 72 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', value: '泰国供应商B', confidence: 85 }]), correctionStatus: 'pending' },
    { id: 'inv-003', invoiceNo: 'INV-2026-0425-003', supplierName: '新加坡供应商C', supplierNameEn: 'Singapore Supplier C', amount: 3250.5, currency: 'SGD', status: 'pending_approval', invoiceDate: '2026-04-25', submittedAt: '2026-04-26 10:00', taxAmount: 260.04, supplierTaxId: 'SG-GST-M1234567A', poNo: 'PO-2026-0101', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 88, fieldConfidences: '[]', exceptionType: 'price', applicant: '张明', applicantEn: 'Zhang Ming', appliedAt: '2026-04-26 10:30', reason: '发票金额超出PO金额10%以上，需要采购经理审批' },
    { id: 'inv-004', invoiceNo: 'INV-2026-0425-004', supplierName: '柬埔寨供应商D', supplierNameEn: 'Cambodia Supplier D', amount: 8900000, currency: 'KHR', status: 'pending_classify', invoiceDate: '2026-04-23', submittedAt: '2026-04-26 10:22', taxAmount: 890000, supplierTaxId: 'KH-TIN-987654', poNo: '', market: 'kh', aiGuess: 'non_po', confidence: 65, suspectReasonZh: '未找到关联PO，AI置信度较低', suspectReasonEn: 'No linked PO found, low AI confidence', fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0425-004', confidence: 78 }, { fieldZh: '金额', fieldEn: 'Amount', value: '8900000', confidence: 55 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', value: '柬埔寨供应商D', confidence: 62 }]) },
    { id: 'inv-005', invoiceNo: 'INV-2026-0425-005', supplierName: '老挝供应商E', supplierNameEn: 'Laos Supplier E', amount: 15600000, currency: 'LAK', status: 'completed', invoiceDate: '2026-04-22', submittedAt: '2026-04-26 10:45', taxAmount: 1560000, supplierTaxId: 'LA-TAX-445566', poNo: 'PO-2026-0078', market: 'la', classifyType: 'po', aiGuess: 'po', confidence: 95, fieldConfidences: '[]', postedDate: '2026-04-25', paidDate: '' },
    { id: 'inv-006', invoiceNo: 'INV-2026-0425-006', supplierName: '越南供应商F', supplierNameEn: 'Vietnam Supplier F', amount: 67800000, currency: 'VND', status: 'pending_match', invoiceDate: '2026-04-25', submittedAt: '2026-04-26 11:00', taxAmount: 6780000, supplierTaxId: 'VN-TAX-789012', poNo: 'PO-2026-0115', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 90, fieldConfidences: '[]', matchScene: 'one_to_many', grnNo: 'GRN-2026-0115-A,GRN-2026-0115-B', differenceTypes: JSON.stringify(['quantity', 'tax']), differenceSummary: '数量差异：PO 500件 vs GRN 480件；税金差异：发票税额 6,780,000 vs 系统计算 6,732,000', matchStatus: 'pending_review' },
    { id: 'inv-007', invoiceNo: 'INV-2026-0425-007', supplierName: '泰国供应商G', supplierNameEn: 'Thailand Supplier G', amount: 23400, currency: 'THB', status: 'pending_posting', invoiceDate: '2026-04-24', submittedAt: '2026-04-26 11:15', taxAmount: 1638, supplierTaxId: 'TH-VAT-334455', poNo: 'PO-2026-0120', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 91, fieldConfidences: '[]', failedAt: '2026-04-26 11:45', errorType: 'api_timeout', errorDetail: 'D365 Finance API 响应超时（>30s）', retryCount: 1, d365Response: '{"status":"timeout","message":"Request timed out after 30000ms"}' },
    { id: 'inv-008', invoiceNo: 'INV-2026-0425-008', supplierName: '新加坡供应商H', supplierNameEn: 'Singapore Supplier H', amount: 8920, currency: 'SGD', status: 'rejected', invoiceDate: '2026-04-23', submittedAt: '2026-04-26 11:30', taxAmount: 713.6, supplierTaxId: 'SG-GST-M9876543B', poNo: 'PO-2026-0130', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 75, fieldConfidences: '[]', reason: '发票信息与PO不匹配' },
    { id: 'inv-009', invoiceNo: 'INV-2026-0424-009', supplierName: '越南供应商I', supplierNameEn: 'Vietnam Supplier I', amount: 234500000, currency: 'VND', status: 'paid', invoiceDate: '2026-04-20', submittedAt: '2026-04-25 14:20', taxAmount: 23450000, supplierTaxId: 'VN-TAX-556677', poNo: 'PO-2026-0065', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 96, fieldConfidences: '[]', postedDate: '2026-04-24', paidDate: '2026-04-25' },
    { id: 'inv-010', invoiceNo: 'INV-2026-0424-010', supplierName: '泰国供应商J', supplierNameEn: 'Thailand Supplier J', amount: 156000, currency: 'THB', status: 'exception', invoiceDate: '2026-04-21', submittedAt: '2026-04-25 15:45', taxAmount: 10920, supplierTaxId: 'TH-VAT-112233', poNo: 'PO-2026-0070', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 60, fieldConfidences: '[]', exceptionType: 'po_missing' },
    { id: 'inv-011', invoiceNo: 'INV-2026-0424-011', supplierName: '新加坡供应商K', supplierNameEn: 'Singapore Supplier K', amount: 12800, currency: 'SGD', status: 'completed', invoiceDate: '2026-04-22', submittedAt: '2026-04-25 16:10', taxAmount: 1024, supplierTaxId: 'SG-GST-M5544332C', poNo: 'PO-2026-0072', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 94, fieldConfidences: '[]', postedDate: '2026-04-25', paidDate: '' },
    { id: 'inv-012', invoiceNo: 'INV-2026-0423-012', supplierName: '柬埔寨供应商L', supplierNameEn: 'Cambodia Supplier L', amount: 45600000, currency: 'KHR', status: 'paid', invoiceDate: '2026-04-19', submittedAt: '2026-04-24 09:00', taxAmount: 4560000, supplierTaxId: 'KH-TIN-778899', poNo: 'PO-2026-0055', market: 'kh', classifyType: 'po', aiGuess: 'po', confidence: 97, fieldConfidences: '[]', postedDate: '2026-04-23', paidDate: '2026-04-24' },
    { id: 'inv-013', invoiceNo: 'INV-2026-0423-013', supplierName: '越南供应商A', supplierNameEn: 'Vietnam Supplier A', amount: 56000000, currency: 'VND', status: 'pending_classify', invoiceDate: '2026-04-23', submittedAt: '2026-04-24 08:30', taxAmount: 5600000, supplierTaxId: 'VN-TAX-001234', poNo: '', market: 'vn', aiGuess: 'soa', confidence: 58, suspectReasonZh: '疑似SOA对账单', suspectReasonEn: 'Suspected SOA statement', fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0423-013', confidence: 70 }, { fieldZh: '金额', fieldEn: 'Amount', value: '56000000', confidence: 45 }]) },
    { id: 'inv-014', invoiceNo: 'INV-2026-0422-014', supplierName: '泰国供应商B', supplierNameEn: 'Thailand Supplier B', amount: 89500, currency: 'THB', status: 'pending_classify', invoiceDate: '2026-04-22', submittedAt: '2026-04-24 09:00', taxAmount: 6265, supplierTaxId: 'TH-VAT-567890', poNo: '', market: 'th', aiGuess: 'non_po', confidence: 72, suspectReasonZh: '未找到关联PO', suspectReasonEn: 'No linked PO found', fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0422-014', confidence: 85 }, { fieldZh: '金额', fieldEn: 'Amount', value: '89500', confidence: 60 }]) },
    { id: 'inv-015', invoiceNo: 'INV-2026-0422-015', supplierName: '新加坡供应商C', supplierNameEn: 'Singapore Supplier C', amount: 15800, currency: 'SGD', status: 'pending_correction', invoiceDate: '2026-04-22', submittedAt: '2026-04-24 10:15', taxAmount: 1264, supplierTaxId: 'SG-GST-M1234567A', poNo: 'PO-2026-0098', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 78, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0422-015', confidence: 90 }, { fieldZh: '金额', fieldEn: 'Amount', value: '158OO', confidence: 65 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', value: '新加坡供应商C', confidence: 80 }]), correctionStatus: 'pending' },
    { id: 'inv-016', invoiceNo: 'INV-2026-0421-016', supplierName: '柬埔寨供应商D', supplierNameEn: 'Cambodia Supplier D', amount: 12300000, currency: 'KHR', status: 'pending_correction', invoiceDate: '2026-04-21', submittedAt: '2026-04-24 11:00', taxAmount: 1230000, supplierTaxId: 'KH-TIN-987654', poNo: 'PO-2026-0105', market: 'kh', classifyType: 'po', aiGuess: 'po', confidence: 75, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0421-016', confidence: 88 }, { fieldZh: '税号', fieldEn: 'Tax ID', value: 'KH-TIN-9876S4', confidence: 55 }]), correctionStatus: 'pending' },
    { id: 'inv-017', invoiceNo: 'INV-2026-0421-017', supplierName: '老挝供应商E', supplierNameEn: 'Laos Supplier E', amount: 28900000, currency: 'LAK', status: 'pending_match', invoiceDate: '2026-04-21', submittedAt: '2026-04-24 13:20', taxAmount: 2890000, supplierTaxId: 'LA-TAX-445566', poNo: 'PO-2026-0110', market: 'la', classifyType: 'po', aiGuess: 'po', confidence: 89, fieldConfidences: '[]', matchScene: 'one_to_one', grnNo: 'GRN-2026-0110', differenceTypes: JSON.stringify(['quantity']), differenceSummary: '数量差异：PO 200件 vs GRN 185件', matchStatus: 'pending_review' },
    { id: 'inv-018', invoiceNo: 'INV-2026-0420-018', supplierName: '越南供应商F', supplierNameEn: 'Vietnam Supplier F', amount: 95000000, currency: 'VND', status: 'pending_approval', invoiceDate: '2026-04-20', submittedAt: '2026-04-24 14:30', taxAmount: 9500000, supplierTaxId: 'VN-TAX-789012', poNo: 'PO-2026-0118', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 85, fieldConfidences: '[]', exceptionType: 'quantity', applicant: '李华', applicantEn: 'Li Hua', appliedAt: '2026-04-24 15:00', reason: '发票数量超出PO数量15%，需要审批' },
    { id: 'inv-019', invoiceNo: 'INV-2026-0420-019', supplierName: '泰国供应商G', supplierNameEn: 'Thailand Supplier G', amount: 67800, currency: 'THB', status: 'pending_approval', invoiceDate: '2026-04-20', submittedAt: '2026-04-24 15:45', taxAmount: 4746, supplierTaxId: 'TH-VAT-334455', poNo: 'PO-2026-0122', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 80, fieldConfidences: '[]', exceptionType: 'tax', applicant: '王芳', applicantEn: 'Wang Fang', appliedAt: '2026-04-24 16:00', reason: '发票税率与PO税率不一致' },
    { id: 'inv-020', invoiceNo: 'INV-2026-0419-020', supplierName: '新加坡供应商H', supplierNameEn: 'Singapore Supplier H', amount: 5600, currency: 'SGD', status: 'pending_posting', invoiceDate: '2026-04-19', submittedAt: '2026-04-23 09:00', taxAmount: 448, supplierTaxId: 'SG-GST-M9876543B', poNo: 'PO-2026-0128', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 93, fieldConfidences: '[]', failedAt: '2026-04-23 09:30', errorType: 'data_validation', errorDetail: '供应商税号格式验证失败', retryCount: 2, d365Response: '{"status":"error","code":"VALIDATION_FAILED","message":"Invalid GST number format"}' },
    { id: 'inv-021', invoiceNo: 'INV-2026-0419-021', supplierName: '越南供应商A', supplierNameEn: 'Vietnam Supplier A', amount: 210000000, currency: 'VND', status: 'pending_posting', invoiceDate: '2026-04-19', submittedAt: '2026-04-23 10:00', taxAmount: 21000000, supplierTaxId: 'VN-TAX-001234', poNo: 'PO-2026-0132', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 91, fieldConfidences: '[]', failedAt: '2026-04-23 10:30', errorType: 'network_error', errorDetail: 'D365 Finance API 网络连接中断', retryCount: 1, d365Response: '{"status":"error","code":"NETWORK_ERROR","message":"Connection reset by peer"}' },
    { id: 'inv-022', invoiceNo: 'INV-2026-0418-022', supplierName: '柬埔寨供应商D', supplierNameEn: 'Cambodia Supplier D', amount: 15200000, currency: 'KHR', status: 'pending_classify', invoiceDate: '2026-04-18', submittedAt: '2026-04-23 11:00', taxAmount: 1520000, supplierTaxId: 'KH-TIN-987654', poNo: '', market: 'kh', aiGuess: 'non_po', confidence: 91, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0418-022', confidence: 95 }, { fieldZh: '金额', fieldEn: 'Amount', value: '15200000', confidence: 88 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', value: '柬埔寨供应商D', confidence: 90 }]), suggestedStore: '金边中央仓库', suggestedStoreEn: 'Phnom Penh Central Warehouse', suggestedAccount: '办公费用-行政', suggestedAccountEn: 'Office Expense-Admin' },
    { id: 'inv-023', invoiceNo: 'INV-2026-0418-023', supplierName: '老挝供应商E', supplierNameEn: 'Laos Supplier E', amount: 8900000, currency: 'LAK', status: 'pending_classify', invoiceDate: '2026-04-18', submittedAt: '2026-04-23 11:30', taxAmount: 890000, supplierTaxId: 'LA-TAX-445566', poNo: '', market: 'la', aiGuess: 'non_po', confidence: 65, suspectReasonZh: 'AI置信度较低，无法确定类型', suspectReasonEn: 'Low AI confidence, type uncertain', fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0418-023', confidence: 72 }, { fieldZh: '金额', fieldEn: 'Amount', value: '8900000', confidence: 58 }]), suggestedStore: '万象办公室', suggestedStoreEn: 'Vientiane Office', suggestedAccount: '物流费用', suggestedAccountEn: 'Logistics Expense' },
    { id: 'inv-024', invoiceNo: 'INV-2026-0417-024', supplierName: '越南供应商I', supplierNameEn: 'Vietnam Supplier I', amount: 178000000, currency: 'VND', status: 'completed', invoiceDate: '2026-04-17', submittedAt: '2026-04-22 09:00', taxAmount: 17800000, supplierTaxId: 'VN-TAX-556677', poNo: 'PO-2026-0048', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 96, fieldConfidences: '[]', postedDate: '2026-04-21', paidDate: '' },
    { id: 'inv-025', invoiceNo: 'INV-2026-0416-025', supplierName: '泰国供应商J', supplierNameEn: 'Thailand Supplier J', amount: 234000, currency: 'THB', status: 'rejected', invoiceDate: '2026-04-16', submittedAt: '2026-04-21 10:00', taxAmount: 16380, supplierTaxId: 'TH-VAT-112233', poNo: 'PO-2026-0042', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 70, fieldConfidences: '[]', reason: '供应商信息与PO不匹配' },
    { id: 'inv-026', invoiceNo: 'INV-2026-0415-026', supplierName: '新加坡供应商K', supplierNameEn: 'Singapore Supplier K', amount: 42000, currency: 'SGD', status: 'paid', invoiceDate: '2026-04-15', submittedAt: '2026-04-20 09:00', taxAmount: 3360, supplierTaxId: 'SG-GST-M5544332C', poNo: 'PO-2026-0038', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 98, fieldConfidences: '[]', postedDate: '2026-04-19', paidDate: '2026-04-20' },
    { id: 'inv-027', invoiceNo: 'INV-2026-0414-027', supplierName: '柬埔寨供应商L', supplierNameEn: 'Cambodia Supplier L', amount: 67800000, currency: 'KHR', status: 'exception', invoiceDate: '2026-04-14', submittedAt: '2026-04-19 14:00', taxAmount: 6780000, supplierTaxId: 'KH-TIN-778899', poNo: 'PO-2026-0035', market: 'kh', classifyType: 'po', aiGuess: 'po', confidence: 55, fieldConfidences: '[]', exceptionType: 'low_confidence' },
    { id: 'inv-028', invoiceNo: 'INV-2026-0413-028', supplierName: '越南供应商A', supplierNameEn: 'Vietnam Supplier A', amount: 345000000, currency: 'VND', status: 'pending_correction', invoiceDate: '2026-04-13', submittedAt: '2026-04-19 16:00', taxAmount: 34500000, supplierTaxId: 'VN-TAX-001234', poNo: 'PO-2026-0030', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 76, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0413-028', confidence: 92 }, { fieldZh: '金额', fieldEn: 'Amount', value: '345OOOOOO', confidence: 60 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', value: '越南供应商A', confidence: 88 }]), correctionStatus: 'corrected' },
    { id: 'inv-029', invoiceNo: 'INV-2026-0412-029', supplierName: '泰国供应商B', supplierNameEn: 'Thailand Supplier B', amount: 156000, currency: 'THB', status: 'pending_match', invoiceDate: '2026-04-12', submittedAt: '2026-04-18 09:00', taxAmount: 10920, supplierTaxId: 'TH-VAT-567890', poNo: 'PO-2026-0025', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 87, fieldConfidences: '[]', matchScene: 'one_to_one', grnNo: 'GRN-2026-0025', differenceTypes: JSON.stringify(['price', 'tax']), differenceSummary: '价格差异：PO单价 150 THB vs 发票单价 156 THB；税金差异', matchStatus: 'pending_review' },
    { id: 'inv-030', invoiceNo: 'INV-2026-0411-030', supplierName: '新加坡供应商C', supplierNameEn: 'Singapore Supplier C', amount: 22400, currency: 'SGD', status: 'pending_posting', invoiceDate: '2026-04-11', submittedAt: '2026-04-18 11:00', taxAmount: 1792, supplierTaxId: 'SG-GST-M1234567A', poNo: 'PO-2026-0020', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 92, fieldConfidences: '[]', failedAt: '2026-04-18 11:30', errorType: 'api_timeout', errorDetail: 'D365 Finance API 响应超时（>30s）', retryCount: 2, d365Response: '{"status":"timeout","message":"Request timed out"}' },
    { id: 'inv-031', invoiceNo: 'INV-2026-0410-031', supplierName: '越南供应商I', supplierNameEn: 'Vietnam Supplier I', amount: 189000000, currency: 'VND', status: 'posted', invoiceDate: '2026-04-10', submittedAt: '2026-04-17 09:00', taxAmount: 18900000, supplierTaxId: 'VN-TAX-556677', poNo: 'PO-2026-0015', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 97, fieldConfidences: '[]', postedDate: '2026-04-16' },
    { id: 'inv-032', invoiceNo: 'INV-2026-0409-032', supplierName: '泰国供应商J', supplierNameEn: 'Thailand Supplier J', amount: 345000, currency: 'THB', status: 'posted', invoiceDate: '2026-04-09', submittedAt: '2026-04-16 10:00', taxAmount: 24150, supplierTaxId: 'TH-VAT-112233', poNo: 'PO-2026-0012', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 95, fieldConfidences: '[]', postedDate: '2026-04-15' },
    { id: 'inv-033', invoiceNo: 'INV-2026-0408-033', supplierName: '新加坡供应商K', supplierNameEn: 'Singapore Supplier K', amount: 8900, currency: 'SGD', status: 'paid', invoiceDate: '2026-04-08', submittedAt: '2026-04-15 09:00', taxAmount: 712, supplierTaxId: 'SG-GST-M5544332C', poNo: 'PO-2026-0010', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 99, fieldConfidences: '[]', postedDate: '2026-04-14', paidDate: '2026-04-15' },
    { id: 'inv-034', invoiceNo: 'INV-2026-0407-034', supplierName: '柬埔寨供应商L', supplierNameEn: 'Cambodia Supplier L', amount: 23400000, currency: 'KHR', status: 'posted', invoiceDate: '2026-04-07', submittedAt: '2026-04-14 09:00', taxAmount: 2340000, supplierTaxId: 'KH-TIN-778899', poNo: 'PO-2026-0008', market: 'kh', classifyType: 'po', aiGuess: 'po', confidence: 93, fieldConfidences: '[]', postedDate: '2026-04-13' },
    { id: 'inv-035', invoiceNo: 'INV-2026-0406-035', supplierName: '老挝供应商E', supplierNameEn: 'Laos Supplier E', amount: 34500000, currency: 'LAK', status: 'paid', invoiceDate: '2026-04-06', submittedAt: '2026-04-13 09:00', taxAmount: 3450000, supplierTaxId: 'LA-TAX-445566', poNo: 'PO-2026-0005', market: 'la', classifyType: 'po', aiGuess: 'po', confidence: 96, fieldConfidences: '[]', postedDate: '2026-04-12', paidDate: '2026-04-13' },
    { id: 'inv-036', invoiceNo: 'INV-2026-0405-036', supplierName: '越南供应商A', supplierNameEn: 'Vietnam Supplier A', amount: 456000000, currency: 'VND', status: 'posted', invoiceDate: '2026-04-05', submittedAt: '2026-04-12 09:00', taxAmount: 45600000, supplierTaxId: 'VN-TAX-001234', poNo: 'PO-2026-0003', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 94, fieldConfidences: '[]', postedDate: '2026-04-11' },
    { id: 'inv-037', invoiceNo: 'INV-2026-0404-037', supplierName: '泰国供应商B', supplierNameEn: 'Thailand Supplier B', amount: 567000, currency: 'THB', status: 'rejected', invoiceDate: '2026-04-04', submittedAt: '2026-04-11 09:00', taxAmount: 39690, supplierTaxId: 'TH-VAT-567890', poNo: 'PO-2026-0002', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 68, fieldConfidences: '[]', reason: '发票金额与PO金额差异超过20%' },
    { id: 'inv-038', invoiceNo: 'INV-2026-0403-038', supplierName: '新加坡供应商C', supplierNameEn: 'Singapore Supplier C', amount: 15600, currency: 'SGD', status: 'completed', invoiceDate: '2026-04-03', submittedAt: '2026-04-10 09:00', taxAmount: 1248, supplierTaxId: 'SG-GST-M1234567A', poNo: 'PO-2026-0001', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 97, fieldConfidences: '[]', postedDate: '2026-04-09' },
    { id: 'inv-039', invoiceNo: 'INV-2026-0402-039', supplierName: '柬埔寨供应商D', supplierNameEn: 'Cambodia Supplier D', amount: 34500000, currency: 'KHR', status: 'paid', invoiceDate: '2026-04-02', submittedAt: '2026-04-09 09:00', taxAmount: 3450000, supplierTaxId: 'KH-TIN-987654', poNo: 'PO-2026-0140', market: 'kh', classifyType: 'po', aiGuess: 'po', confidence: 95, fieldConfidences: '[]', postedDate: '2026-04-08', paidDate: '2026-04-09' },
    { id: 'inv-040', invoiceNo: 'INV-2026-0401-040', supplierName: '老挝供应商E', supplierNameEn: 'Laos Supplier E', amount: 45600000, currency: 'LAK', status: 'posted', invoiceDate: '2026-04-01', submittedAt: '2026-04-08 09:00', taxAmount: 4560000, supplierTaxId: 'LA-TAX-445566', poNo: 'PO-2026-0145', market: 'la', classifyType: 'po', aiGuess: 'po', confidence: 92, fieldConfidences: '[]', postedDate: '2026-04-07' },
    { id: 'inv-041', invoiceNo: 'INV-2026-0331-041', supplierName: '越南供应商F', supplierNameEn: 'Vietnam Supplier F', amount: 56700000, currency: 'VND', status: 'rejected', invoiceDate: '2026-03-31', submittedAt: '2026-04-07 09:00', taxAmount: 5670000, supplierTaxId: 'VN-TAX-789012', poNo: 'PO-2026-0150', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 72, fieldConfidences: '[]', reason: '重复发票' },
    { id: 'inv-042', invoiceNo: 'INV-2026-0330-042', supplierName: '泰国供应商G', supplierNameEn: 'Thailand Supplier G', amount: 89000, currency: 'THB', status: 'paid', invoiceDate: '2026-03-30', submittedAt: '2026-04-06 09:00', taxAmount: 6230, supplierTaxId: 'TH-VAT-334455', poNo: 'PO-2026-0155', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 96, fieldConfidences: '[]', postedDate: '2026-04-05', paidDate: '2026-04-06' },
    { id: 'inv-043', invoiceNo: 'INV-2026-0329-043', supplierName: '新加坡供应商H', supplierNameEn: 'Singapore Supplier H', amount: 6780, currency: 'SGD', status: 'completed', invoiceDate: '2026-03-29', submittedAt: '2026-04-05 09:00', taxAmount: 542.4, supplierTaxId: 'SG-GST-M9876543B', poNo: 'PO-2026-0160', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 93, fieldConfidences: '[]', postedDate: '2026-04-04' },
    { id: 'inv-044', invoiceNo: 'INV-2026-0328-044', supplierName: '越南供应商I', supplierNameEn: 'Vietnam Supplier I', amount: 89000000, currency: 'VND', status: 'posted', invoiceDate: '2026-03-28', submittedAt: '2026-04-04 09:00', taxAmount: 8900000, supplierTaxId: 'VN-TAX-556677', poNo: 'PO-2026-0165', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 91, fieldConfidences: '[]', postedDate: '2026-04-03' },
    { id: 'inv-045', invoiceNo: 'INV-2026-0327-045', supplierName: '柬埔寨供应商L', supplierNameEn: 'Cambodia Supplier L', amount: 12300000, currency: 'KHR', status: 'paid', invoiceDate: '2026-03-27', submittedAt: '2026-04-03 09:00', taxAmount: 1230000, supplierTaxId: 'KH-TIN-778899', poNo: 'PO-2026-0170', market: 'kh', classifyType: 'po', aiGuess: 'po', confidence: 98, fieldConfidences: '[]', postedDate: '2026-04-02', paidDate: '2026-04-03' },
    { id: 'inv-046', invoiceNo: 'INV-2026-0326-046', supplierName: '泰国供应商J', supplierNameEn: 'Thailand Supplier J', amount: 278000, currency: 'THB', status: 'rejected', invoiceDate: '2026-03-26', submittedAt: '2026-04-02 09:00', taxAmount: 19460, supplierTaxId: 'TH-VAT-112233', poNo: 'PO-2026-0175', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 65, fieldConfidences: '[]', reason: 'PO已关闭' },
    { id: 'inv-047', invoiceNo: 'INV-2026-0325-047', supplierName: '新加坡供应商K', supplierNameEn: 'Singapore Supplier K', amount: 34500, currency: 'SGD', status: 'posted', invoiceDate: '2026-03-25', submittedAt: '2026-04-01 09:00', taxAmount: 2760, supplierTaxId: 'SG-GST-M5544332C', poNo: 'PO-2026-0180', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 94, fieldConfidences: '[]', postedDate: '2026-03-31' },
    { id: 'inv-048', invoiceNo: 'INV-2026-0324-048', supplierName: '越南供应商A', supplierNameEn: 'Vietnam Supplier A', amount: 567000000, currency: 'VND', status: 'completed', invoiceDate: '2026-03-24', submittedAt: '2026-03-31 09:00', taxAmount: 56700000, supplierTaxId: 'VN-TAX-001234', poNo: 'PO-2026-0185', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 97, fieldConfidences: '[]', postedDate: '2026-03-30' },
    { id: 'inv-049', invoiceNo: 'INV-2026-0323-049', supplierName: '老挝供应商E', supplierNameEn: 'Laos Supplier E', amount: 23400000, currency: 'LAK', status: 'paid', invoiceDate: '2026-03-23', submittedAt: '2026-03-30 09:00', taxAmount: 2340000, supplierTaxId: 'LA-TAX-445566', poNo: 'PO-2026-0190', market: 'la', classifyType: 'po', aiGuess: 'po', confidence: 95, fieldConfidences: '[]', postedDate: '2026-03-29', paidDate: '2026-03-30' },
    { id: 'inv-050', invoiceNo: 'INV-2026-0322-050', supplierName: '泰国供应商B', supplierNameEn: 'Thailand Supplier B', amount: 456000, currency: 'THB', status: 'posted', invoiceDate: '2026-03-22', submittedAt: '2026-03-29 09:00', taxAmount: 31920, supplierTaxId: 'TH-VAT-567890', poNo: 'PO-2026-0195', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 92, fieldConfidences: '[]', postedDate: '2026-03-28' },
    { id: 'inv-051', invoiceNo: 'INV-2026-0426-051', supplierName: '越南供应商F', supplierNameEn: 'Vietnam Supplier F', amount: 78000000, currency: 'VND', status: 'pending_classify', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 14:00', taxAmount: 7800000, supplierTaxId: 'VN-TAX-789012', poNo: '', market: 'vn', aiGuess: 'non_po', confidence: 68, suspectReasonZh: '未找到关联PO', suspectReasonEn: 'No linked PO found', fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0426-051', confidence: 82 }, { fieldZh: '金额', fieldEn: 'Amount', value: '78000000', confidence: 55 }]), suggestedStore: '胡志明仓库', suggestedStoreEn: 'HCM Warehouse', suggestedAccount: '维修费用', suggestedAccountEn: 'Maintenance Expense' },
    { id: 'inv-052', invoiceNo: 'INV-2026-0426-052', supplierName: '泰国供应商G', supplierNameEn: 'Thailand Supplier G', amount: 45600, currency: 'THB', status: 'pending_classify', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 14:15', taxAmount: 3192, supplierTaxId: 'TH-VAT-334455', poNo: '', market: 'th', aiGuess: 'non_po', confidence: 75, suspectReasonZh: '无PO记录', suspectReasonEn: 'No PO record', fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0426-052', confidence: 88 }, { fieldZh: '金额', fieldEn: 'Amount', value: '45600', confidence: 62 }]), suggestedStore: '曼谷办公室', suggestedStoreEn: 'Bangkok Office', suggestedAccount: '办公用品', suggestedAccountEn: 'Office Supplies' },
    { id: 'inv-053', invoiceNo: 'INV-2026-0426-053', supplierName: '新加坡供应商H', supplierNameEn: 'Singapore Supplier H', amount: 9800, currency: 'SGD', status: 'pending_correction', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 14:30', taxAmount: 784, supplierTaxId: 'SG-GST-M9876543B', poNo: 'PO-2026-0200', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 79, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0426-053', confidence: 92 }, { fieldZh: '金额', fieldEn: 'Amount', value: '98OO', confidence: 68 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', value: '新加坡供应商H', confidence: 85 }]), correctionStatus: 'pending' },
    { id: 'inv-054', invoiceNo: 'INV-2026-0426-054', supplierName: '柬埔寨供应商L', supplierNameEn: 'Cambodia Supplier L', amount: 18900000, currency: 'KHR', status: 'pending_correction', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 14:45', taxAmount: 1890000, supplierTaxId: 'KH-TIN-778899', poNo: 'PO-2026-0205', market: 'kh', classifyType: 'po', aiGuess: 'po', confidence: 77, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0426-054', confidence: 90 }, { fieldZh: '税号', fieldEn: 'Tax ID', value: 'KH-TIN-7788S9', confidence: 52 }, { fieldZh: '金额', fieldEn: 'Amount', value: '189OOOOO', confidence: 58 }]), correctionStatus: 'pending' },
    { id: 'inv-055', invoiceNo: 'INV-2026-0426-055', supplierName: '老挝供应商E', supplierNameEn: 'Laos Supplier E', amount: 34500000, currency: 'LAK', status: 'pending_match', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 15:00', taxAmount: 3450000, supplierTaxId: 'LA-TAX-445566', poNo: 'PO-2026-0210', market: 'la', classifyType: 'po', aiGuess: 'po', confidence: 88, fieldConfidences: '[]', matchScene: 'one_to_one', grnNo: 'GRN-2026-0210', differenceTypes: JSON.stringify(['price']), differenceSummary: '价格差异：PO单价 3,500 LAK vs 发票单价 3,450 LAK', matchStatus: 'pending_review' },
    { id: 'inv-056', invoiceNo: 'INV-2026-0426-056', supplierName: '越南供应商I', supplierNameEn: 'Vietnam Supplier I', amount: 156000000, currency: 'VND', status: 'pending_match', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 15:15', taxAmount: 15600000, supplierTaxId: 'VN-TAX-556677', poNo: 'PO-2026-0215', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 91, fieldConfidences: '[]', matchScene: 'one_to_one', grnNo: 'GRN-2026-0215', differenceTypes: JSON.stringify(['quantity', 'price']), differenceSummary: '数量差异：PO 300件 vs GRN 285件；价格差异', matchStatus: 'pending_review' },
    { id: 'inv-057', invoiceNo: 'INV-2026-0426-057', supplierName: '泰国供应商J', supplierNameEn: 'Thailand Supplier J', amount: 189000, currency: 'THB', status: 'pending_approval', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 15:30', taxAmount: 13230, supplierTaxId: 'TH-VAT-112233', poNo: 'PO-2026-0220', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 83, fieldConfidences: '[]', exceptionType: 'price', applicant: '陈伟', applicantEn: 'Chen Wei', appliedAt: '2026-04-26 15:45', reason: '发票单价超出PO单价8%' },
    { id: 'inv-058', invoiceNo: 'INV-2026-0426-058', supplierName: '新加坡供应商K', supplierNameEn: 'Singapore Supplier K', amount: 56000, currency: 'SGD', status: 'pending_approval', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 15:45', taxAmount: 4480, supplierTaxId: 'SG-GST-M5544332C', poNo: 'PO-2026-0225', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 86, fieldConfidences: '[]', exceptionType: 'quantity', applicant: '赵丽', applicantEn: 'Zhao Li', appliedAt: '2026-04-26 16:00', reason: '发票数量超出PO数量12%' },
    { id: 'inv-059', invoiceNo: 'INV-2026-0426-059', supplierName: '柬埔寨供应商D', supplierNameEn: 'Cambodia Supplier D', amount: 27800000, currency: 'KHR', status: 'pending_posting', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 16:00', taxAmount: 2780000, supplierTaxId: 'KH-TIN-987654', poNo: 'PO-2026-0230', market: 'kh', classifyType: 'po', aiGuess: 'po', confidence: 90, fieldConfidences: '[]', failedAt: '2026-04-26 16:30', errorType: 'api_timeout', errorDetail: 'D365 Finance API 响应超时', retryCount: 0, d365Response: '{"status":"timeout","message":"Request timed out"}' },
    { id: 'inv-060', invoiceNo: 'INV-2026-0426-060', supplierName: '越南供应商A', supplierNameEn: 'Vietnam Supplier A', amount: 345000000, currency: 'VND', status: 'pending_posting', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 16:15', taxAmount: 34500000, supplierTaxId: 'VN-TAX-001234', poNo: 'PO-2026-0235', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 93, fieldConfidences: '[]', failedAt: '2026-04-26 16:45', errorType: 'data_validation', errorDetail: '科目代码不存在', retryCount: 1, d365Response: '{"status":"error","code":"INVALID_ACCOUNT","message":"Account code 601020 not found"}' },
    { id: 'inv-061', invoiceNo: 'INV-2026-0426-061', supplierName: '泰国供应商B', supplierNameEn: 'Thailand Supplier B', amount: 56700, currency: 'THB', status: 'pending_classify', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 16:30', taxAmount: 3969, supplierTaxId: 'TH-VAT-567890', poNo: '', market: 'th', classifyType: 'non_po', aiGuess: 'non_po', confidence: 88, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0426-061', confidence: 94 }, { fieldZh: '金额', fieldEn: 'Amount', value: '56700', confidence: 82 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', value: '泰国供应商B', confidence: 90 }]), suggestedStore: '曼谷中央仓库', suggestedStoreEn: 'Bangkok Central Warehouse', suggestedAccount: '市场推广费', suggestedAccountEn: 'Marketing Expense' },
    { id: 'inv-062', invoiceNo: 'INV-2026-0426-062', supplierName: '新加坡供应商C', supplierNameEn: 'Singapore Supplier C', amount: 18900, currency: 'SGD', status: 'pending_correction', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 16:45', taxAmount: 1512, supplierTaxId: 'SG-GST-M1234567A', poNo: 'PO-2026-0240', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 80, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0426-O62', confidence: 55 }, { fieldZh: '金额', fieldEn: 'Amount', value: '189OO', confidence: 62 }]), correctionStatus: 'pending' },
    { id: 'inv-063', invoiceNo: 'INV-2026-0426-063', supplierName: '老挝供应商E', supplierNameEn: 'Laos Supplier E', amount: 45600000, currency: 'LAK', status: 'pending_match', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 17:00', taxAmount: 4560000, supplierTaxId: 'LA-TAX-445566', poNo: 'PO-2026-0245', market: 'la', classifyType: 'po', aiGuess: 'po', confidence: 86, fieldConfidences: '[]', matchScene: 'one_to_many', grnNo: 'GRN-2026-0245-A,GRN-2026-0245-B', differenceTypes: JSON.stringify(['tax']), differenceSummary: '税金差异：发票税额 4,560,000 vs 系统计算 4,514,500', matchStatus: 'pending_review' },
    { id: 'inv-064', invoiceNo: 'INV-2026-0426-064', supplierName: '越南供应商F', supplierNameEn: 'Vietnam Supplier F', amount: 89000000, currency: 'VND', status: 'pending_approval', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 17:15', taxAmount: 8900000, supplierTaxId: 'VN-TAX-789012', poNo: 'PO-2026-0250', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 84, fieldConfidences: '[]', exceptionType: 'po_missing', applicant: '张明', applicantEn: 'Zhang Ming', appliedAt: '2026-04-26 17:30', reason: '关联PO已关闭，需要采购经理确认' },
    { id: 'inv-065', invoiceNo: 'INV-2026-0426-065', supplierName: '柬埔寨供应商D', supplierNameEn: 'Cambodia Supplier D', amount: 34500000, currency: 'KHR', status: 'pending_classify', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 17:30', taxAmount: 3450000, supplierTaxId: 'KH-TIN-987654', poNo: '', market: 'kh', aiGuess: 'soa', confidence: 62, suspectReasonZh: '疑似SOA对账单，需确认', suspectReasonEn: 'Suspected SOA statement, needs confirmation', fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0426-065', confidence: 68 }, { fieldZh: '金额', fieldEn: 'Amount', value: '34500000', confidence: 50 }]) },
    { id: 'inv-066', invoiceNo: 'INV-2026-0426-066', supplierName: '泰国供应商G', supplierNameEn: 'Thailand Supplier G', amount: 34500, currency: 'THB', status: 'pending_posting', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 17:45', taxAmount: 2415, supplierTaxId: 'TH-VAT-334455', poNo: 'PO-2026-0255', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 89, fieldConfidences: '[]', failedAt: '2026-04-26 18:00', errorType: 'network_error', errorDetail: 'D365网络连接中断', retryCount: 0, d365Response: '{"status":"error","code":"NETWORK_ERROR","message":"Connection refused"}' },
    { id: 'inv-067', invoiceNo: 'INV-2026-0426-067', supplierName: '新加坡供应商H', supplierNameEn: 'Singapore Supplier H', amount: 7800, currency: 'SGD', status: 'pending_correction', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 18:00', taxAmount: 624, supplierTaxId: 'SG-GST-M9876543B', poNo: 'PO-2026-0260', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 74, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0426-067', confidence: 88 }, { fieldZh: 'GST号', fieldEn: 'GST Reg No.', value: 'SG-GST-M9876543B', confidence: 48 }]), correctionStatus: 'pending' },
    { id: 'inv-068', invoiceNo: 'INV-2026-0426-068', supplierName: '越南供应商I', supplierNameEn: 'Vietnam Supplier I', amount: 234000000, currency: 'VND', status: 'pending_match', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 18:15', taxAmount: 23400000, supplierTaxId: 'VN-TAX-556677', poNo: 'PO-2026-0265', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 87, fieldConfidences: '[]', matchScene: 'one_to_one', grnNo: 'GRN-2026-0265', differenceTypes: JSON.stringify(['price', 'quantity']), differenceSummary: '价格差异：PO单价 23,000 VND vs 发票单价 23,400 VND；数量差异', matchStatus: 'pending_review' },
    { id: 'inv-069', invoiceNo: 'INV-2026-0426-069', supplierName: '泰国供应商J', supplierNameEn: 'Thailand Supplier J', amount: 456000, currency: 'THB', status: 'exception', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 18:30', taxAmount: 31920, supplierTaxId: 'TH-VAT-112233', poNo: 'PO-2026-0270', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 52, fieldConfidences: '[]', exceptionType: 'price' },
    { id: 'inv-070', invoiceNo: 'INV-2026-0426-070', supplierName: '新加坡供应商K', supplierNameEn: 'Singapore Supplier K', amount: 28900, currency: 'SGD', status: 'pending_approval', invoiceDate: '2026-04-26', submittedAt: '2026-04-26 18:45', taxAmount: 2312, supplierTaxId: 'SG-GST-M5544332C', poNo: 'PO-2026-0275', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 82, fieldConfidences: '[]', exceptionType: 'tax', applicant: '李华', applicantEn: 'Li Hua', appliedAt: '2026-04-26 19:00', reason: 'GST税率不一致：发票8% vs PO7%' },
    { id: 'inv-071', invoiceNo: 'INV-2026-0427-071', supplierName: '越南供应商A', supplierNameEn: 'Vietnam Supplier A', amount: 67000000, currency: 'VND', status: 'pending_classify', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 08:00', taxAmount: 6700000, supplierTaxId: 'VN-TAX-001234', poNo: '', market: 'vn', aiGuess: 'non_po', confidence: 70, suspectReasonZh: '未找到关联PO', suspectReasonEn: 'No linked PO found', fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0427-071', confidence: 85 }, { fieldZh: '金额', fieldEn: 'Amount', value: '67000000', confidence: 58 }]), suggestedStore: '河内办公室', suggestedStoreEn: 'Hanoi Office', suggestedAccount: '差旅费用', suggestedAccountEn: 'Travel Expense' },
    { id: 'inv-072', invoiceNo: 'INV-2026-0427-072', supplierName: '泰国供应商B', supplierNameEn: 'Thailand Supplier B', amount: 34500, currency: 'THB', status: 'pending_correction', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 08:30', taxAmount: 2415, supplierTaxId: 'TH-VAT-567890', poNo: 'PO-2026-0280', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 81, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0427-072', confidence: 89 }, { fieldZh: '金额', fieldEn: 'Amount', value: '345OO', confidence: 63 }]), correctionStatus: 'pending' },
    { id: 'inv-073', invoiceNo: 'INV-2026-0427-073', supplierName: '新加坡供应商C', supplierNameEn: 'Singapore Supplier C', amount: 12300, currency: 'SGD', status: 'pending_match', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 09:00', taxAmount: 984, supplierTaxId: 'SG-GST-M1234567A', poNo: 'PO-2026-0285', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 90, fieldConfidences: '[]', matchScene: 'one_to_one', grnNo: 'GRN-2026-0285', differenceTypes: JSON.stringify(['price']), differenceSummary: '价格差异：PO单价 12.5 SGD vs 发票单价 12.3 SGD', matchStatus: 'pending_review' },
    { id: 'inv-074', invoiceNo: 'INV-2026-0427-074', supplierName: '柬埔寨供应商D', supplierNameEn: 'Cambodia Supplier D', amount: 45600000, currency: 'KHR', status: 'pending_approval', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 09:30', taxAmount: 4560000, supplierTaxId: 'KH-TIN-987654', poNo: 'PO-2026-0290', market: 'kh', classifyType: 'po', aiGuess: 'po', confidence: 84, fieldConfidences: '[]', exceptionType: 'price', applicant: '刘伟', applicantEn: 'Liu Wei', appliedAt: '2026-04-27 10:00', reason: '发票金额超出PO金额5%' },
    { id: 'inv-075', invoiceNo: 'INV-2026-0427-075', supplierName: '老挝供应商E', supplierNameEn: 'Laos Supplier E', amount: 56700000, currency: 'LAK', status: 'pending_posting', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 10:00', taxAmount: 5670000, supplierTaxId: 'LA-TAX-445566', poNo: 'PO-2026-0295', market: 'la', classifyType: 'po', aiGuess: 'po', confidence: 92, fieldConfidences: '[]', failedAt: '2026-04-27 10:30', errorType: 'api_timeout', errorDetail: 'D365 API响应超时', retryCount: 0, d365Response: '{"status":"timeout"}' },
    { id: 'inv-076', invoiceNo: 'INV-2026-0427-076', supplierName: '越南供应商F', supplierNameEn: 'Vietnam Supplier F', amount: 89000000, currency: 'VND', status: 'pending_classify', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 10:30', taxAmount: 8900000, supplierTaxId: 'VN-TAX-789012', poNo: '', market: 'vn', classifyType: 'non_po', aiGuess: 'non_po', confidence: 85, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0427-076', confidence: 92 }, { fieldZh: '金额', fieldEn: 'Amount', value: '89000000', confidence: 78 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', value: '越南供应商F', confidence: 88 }]), suggestedStore: '胡志明仓库', suggestedStoreEn: 'HCM Warehouse', suggestedAccount: '设备维护费', suggestedAccountEn: 'Equipment Maintenance' },
    { id: 'inv-077', invoiceNo: 'INV-2026-0427-077', supplierName: '泰国供应商G', supplierNameEn: 'Thailand Supplier G', amount: 78900, currency: 'THB', status: 'pending_correction', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 11:00', taxAmount: 5523, supplierTaxId: 'TH-VAT-334455', poNo: 'PO-2026-0300', market: 'th', classifyType: 'po', aiGuess: 'po', confidence: 76, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0427-077', confidence: 88 }, { fieldZh: '税号', fieldEn: 'Tax ID', value: 'TH-VAT-3344SS', confidence: 50 }]), correctionStatus: 'pending' },
    { id: 'inv-078', invoiceNo: 'INV-2026-0427-078', supplierName: '新加坡供应商H', supplierNameEn: 'Singapore Supplier H', amount: 15600, currency: 'SGD', status: 'pending_match', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 11:30', taxAmount: 1248, supplierTaxId: 'SG-GST-M9876543B', poNo: 'PO-2026-0305', market: 'sg', classifyType: 'po', aiGuess: 'po', confidence: 88, fieldConfidences: '[]', matchScene: 'one_to_one', grnNo: 'GRN-2026-0305', differenceTypes: JSON.stringify(['quantity']), differenceSummary: '数量差异：PO 100件 vs GRN 95件', matchStatus: 'pending_review' },
    { id: 'inv-079', invoiceNo: 'INV-2026-0427-079', supplierName: '柬埔寨供应商L', supplierNameEn: 'Cambodia Supplier L', amount: 23400000, currency: 'KHR', status: 'pending_approval', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 12:00', taxAmount: 2340000, supplierTaxId: 'KH-TIN-778899', poNo: 'PO-2026-0310', market: 'kh', classifyType: 'po', aiGuess: 'po', confidence: 81, fieldConfidences: '[]', exceptionType: 'quantity', applicant: '黄敏', applicantEn: 'Huang Min', appliedAt: '2026-04-27 12:30', reason: '发票数量超出PO数量10%' },
    { id: 'inv-080', invoiceNo: 'INV-2026-0427-080', supplierName: '越南供应商I', supplierNameEn: 'Vietnam Supplier I', amount: 345000000, currency: 'VND', status: 'pending_posting', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 13:00', taxAmount: 34500000, supplierTaxId: 'VN-TAX-556677', poNo: 'PO-2026-0315', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 94, fieldConfidences: '[]', failedAt: '2026-04-27 13:30', errorType: 'data_validation', errorDetail: '成本中心代码无效', retryCount: 1, d365Response: '{"status":"error","code":"INVALID_COST_CENTER"}' },
    { id: 'inv-081', invoiceNo: 'INV-2026-0427-081', supplierName: '老挝供应商E', supplierNameEn: 'Laos Supplier E', amount: 23400000, currency: 'LAK', status: 'pending_approval', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 13:30', taxAmount: 2340000, supplierTaxId: 'LA-TAX-445566', poNo: 'PO-2026-0320', market: 'la', classifyType: 'po', aiGuess: 'po', confidence: 83, fieldConfidences: '[]', exceptionType: 'price', applicant: '刘伟', applicantEn: 'Liu Wei', appliedAt: '2026-04-27 14:00', reason: '发票金额超出PO金额8%' },
    { id: 'inv-082', invoiceNo: 'INV-2026-0427-082', supplierName: '越南供应商A', supplierNameEn: 'Vietnam Supplier A', amount: 56700000, currency: 'VND', status: 'pending_posting', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 14:00', taxAmount: 5670000, supplierTaxId: 'VN-TAX-001234', poNo: 'PO-2026-0325', market: 'vn', classifyType: 'po', aiGuess: 'po', confidence: 91, fieldConfidences: '[]', failedAt: '2026-04-27 14:30', errorType: 'api_timeout', errorDetail: 'D365 API响应超时', retryCount: 0, d365Response: '{"status":"timeout"}' },
    { id: 'inv-083', invoiceNo: 'INV-2026-0427-083', supplierName: '泰国供应商B', supplierNameEn: 'Thailand Supplier B', amount: 67800, currency: 'THB', status: 'pending_classify', invoiceDate: '2026-04-27', submittedAt: '2026-04-27 14:30', taxAmount: 4746, supplierTaxId: 'TH-VAT-567890', poNo: '', market: 'th', classifyType: 'non_po', aiGuess: 'non_po', confidence: 82, fieldConfidences: JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', value: 'INV-2026-0427-083', confidence: 90 }, { fieldZh: '金额', fieldEn: 'Amount', value: '67800', confidence: 75 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', value: '泰国供应商B', confidence: 85 }]), suggestedStore: '清迈仓库', suggestedStoreEn: 'Chiang Mai Warehouse', suggestedAccount: '运输费用', suggestedAccountEn: 'Transport Expense' },
  ]

  for (const inv of invoices) {
    runRun(`INSERT OR IGNORE INTO invoices (
      id, invoice_no, supplier_name, supplier_name_en, amount, currency, status,
      invoice_date, submitted_at, tax_amount, supplier_tax_id, po_no, market,
      classify_type, ai_guess, confidence, suspect_reason_zh, suspect_reason_en,
      field_confidences, correction_status, match_scene, grn_no, difference_types,
      difference_summary, match_status, exception_type, applicant, applicant_en,
      applied_at, reason, posted_date, paid_date, failed_at, error_type,
      error_detail, retry_count, d365_response, suggested_store, suggested_store_en,
      suggested_account, suggested_account_en
    ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, [
      inv.id, inv.invoiceNo, inv.supplierName, inv.supplierNameEn,
      inv.amount, inv.currency, inv.status,
      inv.invoiceDate, inv.submittedAt, inv.taxAmount, inv.supplierTaxId, inv.poNo, inv.market,
      inv.classifyType || null, inv.aiGuess || null, inv.confidence || null,
      inv.suspectReasonZh || null, inv.suspectReasonEn || null,
      inv.fieldConfidences || '[]',
      inv.correctionStatus || null, inv.matchScene || null, inv.grnNo || '',
      inv.differenceTypes || '[]',
      inv.differenceSummary || '', inv.matchStatus || null,
      inv.exceptionType || null, inv.applicant || null, inv.applicantEn || null,
      inv.appliedAt || null, inv.reason || '',
      inv.postedDate || null, inv.paidDate || null,
      inv.failedAt || null, inv.errorType || null,
      inv.errorDetail || '', inv.retryCount || 0,
      inv.d365Response || '',
      inv.suggestedStore || null, inv.suggestedStoreEn || null,
      inv.suggestedAccount || null, inv.suggestedAccountEn || null
    ])
  }
}

function seedLineItems() {
  const items = [
    ['li-001', 'inv-002', '办公耗材', 'Office Supplies', 10, 4580, 45800, 7, 72, JSON.stringify([{ fieldZh: '品名', fieldEn: 'Item Name', confidence: 80 }, { fieldZh: '数量', fieldEn: 'Quantity', confidence: 65 }, { fieldZh: '单价', fieldEn: 'Unit Price', confidence: 70 }])],
    ['li-002', 'inv-015', 'IT设备', 'IT Equipment', 5, 3160, 15800, 8, 65, JSON.stringify([{ fieldZh: '品名', fieldEn: 'Item Name', confidence: 75 }, { fieldZh: '数量', fieldEn: 'Quantity', confidence: 60 }, { fieldZh: '单价', fieldEn: 'Unit Price', confidence: 62 }])],
    ['li-003', 'inv-053', '清洁用品', 'Cleaning Supplies', 20, 490, 9800, 8, 68, JSON.stringify([{ fieldZh: '品名', fieldEn: 'Item Name', confidence: 82 }, { fieldZh: '数量', fieldEn: 'Quantity', confidence: 58 }, { fieldZh: '单价', fieldEn: 'Unit Price', confidence: 65 }])],
    ['li-004', 'inv-054', '建筑材料', 'Building Materials', 15, 1260000, 18900000, 10, 58, JSON.stringify([{ fieldZh: '品名', fieldEn: 'Item Name', confidence: 70 }, { fieldZh: '数量', fieldEn: 'Quantity', confidence: 52 }, { fieldZh: '单价', fieldEn: 'Unit Price', confidence: 55 }])],
    ['li-005', 'inv-062', '咨询服务', 'Consulting Service', 1, 18900, 18900, 8, 62, JSON.stringify([{ fieldZh: '品名', fieldEn: 'Item Name', confidence: 78 }, { fieldZh: '数量', fieldEn: 'Quantity', confidence: 72 }, { fieldZh: '单价', fieldEn: 'Unit Price', confidence: 62 }])],
    ['li-006', 'inv-067', '维修配件', 'Repair Parts', 8, 975, 7800, 8, 74, JSON.stringify([{ fieldZh: '品名', fieldEn: 'Item Name', confidence: 85 }, { fieldZh: '数量', fieldEn: 'Quantity', confidence: 68 }, { fieldZh: '单价', fieldEn: 'Unit Price', confidence: 70 }])],
  ]
  for (const li of items) {
    runRun('INSERT OR IGNORE INTO invoice_line_items (id, invoice_id, name, name_en, quantity, unit_price, amount, tax_rate, confidence, field_confidences) VALUES (?,?,?,?,?,?,?,?,?,?)', li)
  }
}

function seedMatchRules() {
  const rules = [
    ['mr-sg', 'sg', JSON.stringify([{ field: 'poNo', labelZh: 'PO编号', labelEn: 'PO Number', enabled: true }, { field: 'invoiceNo', labelZh: '发票编号', labelEn: 'Invoice Number', enabled: true }, { field: 'amount', labelZh: '金额', labelEn: 'Amount', enabled: true }, { field: 'supplierTaxId', labelZh: '供应商税号', labelEn: 'Supplier Tax ID', enabled: true }]), 5, 5, 0, 95],
    ['mr-th', 'th', JSON.stringify([{ field: 'poNo', labelZh: 'PO编号', labelEn: 'PO Number', enabled: true }, { field: 'invoiceNo', labelZh: '发票编号', labelEn: 'Invoice Number', enabled: true }, { field: 'amount', labelZh: '金额', labelEn: 'Amount', enabled: true }, { field: 'supplierTaxId', labelZh: '供应商税号', labelEn: 'Supplier Tax ID', enabled: true }]), 3, 3, 0, 90],
    ['mr-vn', 'vn', JSON.stringify([{ field: 'poNo', labelZh: 'PO编号', labelEn: 'PO Number', enabled: true }, { field: 'invoiceNo', labelZh: '发票编号', labelEn: 'Invoice Number', enabled: true }, { field: 'amount', labelZh: '金额', labelEn: 'Amount', enabled: true }, { field: 'supplierTaxId', labelZh: '供应商税号', labelEn: 'Supplier Tax ID', enabled: true }]), 5, 5, 0, 90],
    ['mr-kh', 'kh', JSON.stringify([{ field: 'poNo', labelZh: 'PO编号', labelEn: 'PO Number', enabled: true }, { field: 'invoiceNo', labelZh: '发票编号', labelEn: 'Invoice Number', enabled: true }, { field: 'amount', labelZh: '金额', labelEn: 'Amount', enabled: true }]), 10, 10, 0, 85],
    ['mr-la', 'la', JSON.stringify([{ field: 'poNo', labelZh: 'PO编号', labelEn: 'PO Number', enabled: true }, { field: 'invoiceNo', labelZh: '发票编号', labelEn: 'Invoice Number', enabled: true }, { field: 'amount', labelZh: '金额', labelEn: 'Amount', enabled: true }]), 8, 8, 0, 85],
  ]
  for (const r of rules) {
    runRun('INSERT OR IGNORE INTO match_rule_configs (id,market,match_fields,price_tolerance,quantity_tolerance,amount_tolerance,auto_match_threshold) VALUES (?,?,?,?,?,?,?)', r)
  }
}

function seedMarketRules() {
  const rules = [
    ['mk-sg', 'sg', 'SGD', 8, 'DD/MM/YYYY', 'GST注册号必填', 'GST registration number required', JSON.stringify([{ field: 'invoiceNo', labelZh: '发票号码', labelEn: 'Invoice No.', required: true }, { field: 'gstRegNo', labelZh: 'GST注册号', labelEn: 'GST Reg No.', required: true }, { field: 'amount', labelZh: '金额', labelEn: 'Amount', required: true }])],
    ['mk-th', 'th', 'THB', 7, 'DD/MM/YYYY', '需要增值税登记号', 'VAT registration number required', JSON.stringify([{ field: 'invoiceNo', labelZh: '发票号码', labelEn: 'Invoice No.', required: true }, { field: 'vatRegNo', labelZh: '增值税登记号', labelEn: 'VAT Reg No.', required: true }, { field: 'amount', labelZh: '金额', labelEn: 'Amount', required: true }])],
    ['mk-vn', 'vn', 'VND', 10, 'DD/MM/YYYY', '需要企业税号', 'Enterprise tax ID required', JSON.stringify([{ field: 'invoiceNo', labelZh: '发票号码', labelEn: 'Invoice No.', required: true }, { field: 'taxId', labelZh: '企业税号', labelEn: 'Tax ID', required: true }, { field: 'amount', labelZh: '金额', labelEn: 'Amount', required: true }])],
    ['mk-kh', 'kh', 'KHR', 10, 'DD-MM-YYYY', '需要TIN号码', 'TIN number required', JSON.stringify([{ field: 'invoiceNo', labelZh: '发票号码', labelEn: 'Invoice No.', required: true }, { field: 'tin', labelZh: 'TIN号码', labelEn: 'TIN Number', required: true }, { field: 'amount', labelZh: '金额', labelEn: 'Amount', required: true }])],
    ['mk-la', 'la', 'LAK', 0, 'DD/MM/YYYY', '无增值税', 'No VAT applicable', JSON.stringify([{ field: 'invoiceNo', labelZh: '发票号码', labelEn: 'Invoice No.', required: true }, { field: 'amount', labelZh: '金额', labelEn: 'Amount', required: true }])],
  ]
  for (const r of rules) {
    runRun('INSERT OR IGNORE INTO market_rules (id,market,currency,tax_rate,date_format,special_requirement_zh,special_requirement_en,required_fields) VALUES (?,?,?,?,?,?,?,?)', r)
  }
}

function seedUsers() {
  const users = [
    ['usr-001', 'zhangming', '张明', 'Zhang Ming', '采购部', 'Procurement', 'zhangming@meixin.com', JSON.stringify([{ id: 'role-buyer', labelZh: '采购部门', labelEn: 'Buyer' }]), '全部市场', 'All Markets', 'active'],
    ['usr-002', 'lihua', '李华', 'Li Hua', '应付账款组', 'AP Team', 'lihua@meixin.com', JSON.stringify([{ id: 'role-ap', labelZh: 'AP处理员', labelEn: 'AP Processor' }]), '全部市场', 'All Markets', 'active'],
    ['usr-003', 'wangfang', '王芳', 'Wang Fang', '财务部', 'Finance', 'wangfang@meixin.com', JSON.stringify([{ id: 'role-fin-mgr', labelZh: '财务主管', labelEn: 'Finance Manager' }]), '全部市场', 'All Markets', 'active'],
    ['usr-004', 'chenwei', '陈伟', 'Chen Wei', '应付账款组', 'AP Team', 'chenwei@meixin.com', JSON.stringify([{ id: 'role-ap-reviewer', labelZh: 'AP审核员', labelEn: 'AP Reviewer' }]), '全部市场', 'All Markets', 'active'],
    ['usr-005', 'admin', '系统管理员', 'System Admin', 'IT部', 'IT', 'admin@meixin.com', JSON.stringify([{ id: 'role-admin', labelZh: '系统管理员', labelEn: 'System Admin' }]), '全部市场', 'All Markets', 'active'],
    ['usr-006', 'aitrainer', 'AI训练员', 'AI Trainer', 'IT部', 'IT', 'aitrainer@meixin.com', JSON.stringify([{ id: 'role-ai', labelZh: 'AI训练员', labelEn: 'AI Trainer' }]), '全部市场', 'All Markets', 'active'],
    ['usr-007', 'zhaoli', '赵丽', 'Zhao Li', '税务组', 'Tax', 'zhaoli@meixin.com', JSON.stringify([{ id: 'role-ap', labelZh: 'AP处理员', labelEn: 'AP Processor' }]), '越南、泰国', 'Vietnam, Thailand', 'active'],
    ['usr-008', 'sunqiang', '孙强', 'Sun Qiang', '采购部', 'Procurement', 'sunqiang@meixin.com', JSON.stringify([{ id: 'role-buyer', labelZh: '采购部门', labelEn: 'Buyer' }]), '新加坡', 'Singapore', 'inactive'],
    ['usr-009', 'liuwei', '刘伟', 'Liu Wei', '应付账款组', 'AP Team', 'liuwei@meixin.com', JSON.stringify([{ id: 'role-ap', labelZh: 'AP处理员', labelEn: 'AP Processor' }]), '柬埔寨、老挝', 'Cambodia, Laos', 'active'],
    ['usr-010', 'huangmin', '黄敏', 'Huang Min', '采购部', 'Procurement', 'huangmin@meixin.com', JSON.stringify([{ id: 'role-buyer', labelZh: '采购部门', labelEn: 'Buyer' }]), '全部市场', 'All Markets', 'active'],
    ['usr-011', 'zhoujie', '周杰', 'Zhou Jie', '财务部', 'Finance', 'zhoujie@meixin.com', JSON.stringify([{ id: 'role-fin-mgr', labelZh: '财务主管', labelEn: 'Finance Manager' }]), '越南', 'Vietnam', 'active'],
    ['usr-012', 'wudan', '吴丹', 'Wu Dan', 'IT部', 'IT', 'wudan@meixin.com', JSON.stringify([{ id: 'role-ai', labelZh: 'AI训练员', labelEn: 'AI Trainer' }]), '全部市场', 'All Markets', 'inactive'],
  ]
  for (const u of users) {
    runRun('INSERT OR IGNORE INTO system_users (id,username,name_zh,name_en,department_zh,department_en,email,roles,data_permission_zh,data_permission_en,status) VALUES (?,?,?,?,?,?,?,?,?,?,?)', u)
  }
}

function seedRiskControl() {
  runRun('INSERT OR IGNORE INTO risk_control_config (id,auto_post_threshold,high_risk_approval_threshold,credit_note_threshold,confidence_threshold,sample_audit_rate) VALUES (1,10000,50000,5000,90,5)')
}

function seedDataSources() {
  const sources = [
    ['ds-001', '越南邮箱', 'Vietnam Email', 'email', 'ap-vn@meixin.com', 'vn', '5', 'active'],
    ['ds-002', '泰国SharePoint', 'Thailand SharePoint', 'sharepoint', 'https://sharepoint.meixin.com/th/ap', 'th', '10', 'active'],
    ['ds-003', '新加坡网络驱动器', 'Singapore Network Drive', 'network_drive', '\\\\server\\sg\\invoices', 'sg', '15', 'active'],
    ['ds-004', '柬埔寨API', 'Cambodia API', 'api', 'https://api.partner.kh/invoices', 'kh', '30', 'active'],
    ['ds-005', '老挝邮箱', 'Laos Email', 'email', 'ap-la@meixin.com', 'la', '10', 'active'],
    ['ds-006', '总部SharePoint', 'HQ SharePoint', 'sharepoint', 'https://sharepoint.meixin.com/hq/ap', 'sg', '5', 'inactive'],
    ['ds-007', '越南SharePoint', 'Vietnam SharePoint', 'sharepoint', 'https://sharepoint.meixin.com/vn/ap', 'vn', '10', 'active'],
    ['ds-008', '泰国邮箱', 'Thailand Email', 'email', 'ap-th@meixin.com', 'th', '5', 'active'],
    ['ds-009', '新加坡API', 'Singapore API', 'api', 'https://api.partner.sg/invoices', 'sg', '30', 'active'],
    ['ds-010', '柬埔寨邮箱', 'Cambodia Email', 'email', 'ap-kh@meixin.com', 'kh', '10', 'inactive'],
    ['ds-011', '老挝网络驱动器', 'Laos Network Drive', 'network_drive', '\\\\server\\la\\invoices', 'la', '15', 'active'],
  ]
  for (const s of sources) {
    runRun('INSERT OR IGNORE INTO data_sources (id,name_zh,name_en,type,path,market,frequency,status) VALUES (?,?,?,?,?,?,?,?)', s)
  }
}

function seedExceptionRoutes() {
  const routes = [
    ['er-001', '价格差异', 'Price Difference', '采购部', 'Procurement', 1, 1],
    ['er-002', '数量差异', 'Quantity Difference', '采购部', 'Procurement', 1, 1],
    ['er-003', 'PO无效', 'Invalid PO', '采购部', 'Procurement', 1, 1],
    ['er-004', '税率差异', 'Tax Rate Difference', '税务/财务', 'Tax/Finance', 1, 1],
    ['er-005', '信心过低', 'Low Confidence', '人工纠错', 'Manual Correction', 0, 1],
    ['er-006', '供应商未识别', 'Unrecognized Supplier', '人工纠错', 'Manual Correction', 0, 0],
    ['er-007', '重复发票', 'Duplicate Invoice', '人工纠错', 'Manual Correction', 0, 1],
    ['er-008', '金额超限', 'Amount Over Limit', '财务主管', 'Finance Manager', 1, 1],
    ['er-009', '币种不匹配', 'Currency Mismatch', '人工纠错', 'Manual Correction', 0, 1],
    ['er-010', 'GRN缺失', 'Missing GRN', '采购部', 'Procurement', 1, 0],
  ]
  for (const r of routes) {
    runRun('INSERT OR IGNORE INTO exception_routes (id,exception_type_zh,exception_type_en,target_queue_zh,target_queue_en,requires_approval,enabled) VALUES (?,?,?,?,?,?,?)', r)
  }
}

function seedIntegrationServices() {
  const services = [
    ['is-001', 'D365 Finance API', 'D365 Finance API', 'normal', 99.2, 450, 2, '2026-04-26 12:00'],
    ['is-002', 'D365供应商同步', 'D365 Supplier Sync', 'degraded', 87.5, 1200, 15, '2026-04-26 12:00'],
    ['is-003', 'OCR识别服务', 'OCR Service', 'normal', 95.8, 2800, 5, '2026-04-26 12:00'],
    ['is-004', '邮件抓取服务', 'Email Fetch Service', 'normal', 99.5, 800, 1, '2026-04-26 12:00'],
    ['is-005', 'LDAP认证服务', 'LDAP Auth Service', 'error', 45.0, 5000, 120, '2026-04-26 12:00'],
    ['is-006', 'D365采购同步', 'D365 Procurement Sync', 'normal', 98.1, 650, 3, '2026-04-26 12:00'],
    ['is-007', 'PDF解析服务', 'PDF Parser Service', 'normal', 97.3, 1500, 8, '2026-04-26 12:00'],
    ['is-008', '汇率查询API', 'Exchange Rate API', 'degraded', 82.0, 2000, 25, '2026-04-26 12:00'],
    ['is-009', 'GRN匹配服务', 'GRN Match Service', 'normal', 96.5, 900, 4, '2026-04-26 12:00'],
    ['is-010', '通知推送服务', 'Notification Service', 'normal', 99.8, 200, 0, '2026-04-26 12:00'],
    ['is-011', '文件存储服务', 'File Storage Service', 'error', 30.0, 8000, 200, '2026-04-26 12:00'],
  ]
  for (const s of services) {
    runRun('INSERT OR IGNORE INTO integration_services (id,service_name_zh,service_name_en,status,success_rate,avg_response_time,fail_count,last_checked_at) VALUES (?,?,?,?,?,?,?,?)', s)
  }
}

function seedFailedQueue() {
  const items = [
    ['fq-001', 'INV-2026-0425-007', '2026-04-26 11:45', 'ERR_TIMEOUT', 'D365 API响应超时', 'D365 API response timeout', 1],
    ['fq-002', 'INV-2026-0424-013', '2026-04-25 16:30', 'ERR_VALIDATION', '供应商税号格式不正确', 'Invalid supplier tax ID format', 2],
    ['fq-003', 'INV-2026-0423-014', '2026-04-24 09:15', 'ERR_NETWORK', '网络连接中断', 'Network connection lost', 3],
    ['fq-004', 'INV-2026-0422-015', '2026-04-23 14:00', 'ERR_VALIDATION', '金额字段为空', 'Amount field is empty', 1],
    ['fq-005', 'INV-2026-0421-016', '2026-04-22 11:30', 'ERR_TIMEOUT', 'OCR服务超时', 'OCR service timeout', 2],
    ['fq-006', 'INV-2026-0426-059', '2026-04-26 16:30', 'ERR_TIMEOUT', 'D365 API响应超时', 'D365 API response timeout', 0],
    ['fq-007', 'INV-2026-0426-060', '2026-04-26 16:45', 'ERR_VALIDATION', '科目代码不存在', 'Account code not found', 1],
    ['fq-008', 'INV-2026-0426-066', '2026-04-26 18:00', 'ERR_NETWORK', 'D365网络连接中断', 'D365 network connection lost', 0],
    ['fq-009', 'INV-2026-0419-020', '2026-04-23 09:30', 'ERR_VALIDATION', '供应商税号格式验证失败', 'Invalid GST number format', 2],
    ['fq-010', 'INV-2026-0411-030', '2026-04-18 11:30', 'ERR_TIMEOUT', 'D365 API响应超时', 'D365 API response timeout', 2],
    ['fq-011', 'INV-2026-0419-021', '2026-04-23 10:30', 'ERR_NETWORK', '网络连接被重置', 'Connection reset by peer', 1],
  ]
  for (const item of items) {
    runRun('INSERT OR IGNORE INTO failed_queue_items (id,invoice_no,failed_at,error_code,error_message_zh,error_message_en,retry_count) VALUES (?,?,?,?,?,?,?)', item)
  }
}

function seedSlaRules() {
  const rules = [
    ['sla-001', '价格差异', 'Price Difference', 24, 4, 'both', 1, '财务主管', 'Finance Manager', 1],
    ['sla-002', '数量差异', 'Quantity Difference', 24, 4, 'both', 1, '财务主管', 'Finance Manager', 1],
    ['sla-003', 'PO无效', 'Invalid PO', 48, 8, 'email', 1, '采购经理', 'Procurement Manager', 1],
    ['sla-004', '税率差异', 'Tax Rate Difference', 24, 4, 'notification', 0, '', '', 1],
    ['sla-005', '信心过低', 'Low Confidence', 8, 2, 'notification', 0, '', '', 1],
    ['sla-006', '供应商未识别', 'Unrecognized Supplier', 48, 8, 'email', 1, '系统管理员', 'System Admin', 0],
  ]
  for (const r of rules) {
    runRun('INSERT OR IGNORE INTO sla_rules (id,exception_type_zh,exception_type_en,target_hours,warning_hours,reminder_method,escalation_enabled,escalation_target_zh,escalation_target_en,enabled) VALUES (?,?,?,?,?,?,?,?,?,?)', r)
  }
}

function seedSlaRecords() {
  const records = [
    ['sr-001', 'INV-2026-0425-003', '价格差异', 'Price Difference', '张明', 'Zhang Ming', '2026-04-26 10:30', '2026-04-27 10:30', null, 'within'],
    ['sr-002', 'INV-2026-0424-010', 'PO无效', 'Invalid PO', '李华', 'Li Hua', '2026-04-25 15:45', '2026-04-27 15:45', null, 'within'],
    ['sr-003', 'INV-2026-0423-017', '数量差异', 'Quantity Difference', '王芳', 'Wang Fang', '2026-04-23 09:00', '2026-04-24 09:00', null, 'overdue'],
    ['sr-004', 'INV-2026-0422-018', '税率差异', 'Tax Rate Difference', '陈伟', 'Chen Wei', '2026-04-22 14:00', '2026-04-23 14:00', '2026-04-23 10:00', 'completed'],
    ['sr-005', 'INV-2026-0421-019', '信心过低', 'Low Confidence', '赵丽', 'Zhao Li', '2026-04-21 11:00', '2026-04-21 19:00', null, 'warning'],
    ['sr-006', 'INV-2026-0420-020', '价格差异', 'Price Difference', '张明', 'Zhang Ming', '2026-04-20 08:00', '2026-04-21 08:00', '2026-04-20 22:00', 'completed'],
    ['sr-007', 'INV-2026-0426-057', '价格差异', 'Price Difference', '陈伟', 'Chen Wei', '2026-04-26 15:45', '2026-04-27 15:45', null, 'within'],
    ['sr-008', 'INV-2026-0426-058', '数量差异', 'Quantity Difference', '赵丽', 'Zhao Li', '2026-04-26 16:00', '2026-04-27 16:00', null, 'within'],
    ['sr-009', 'INV-2026-0426-064', 'PO无效', 'Invalid PO', '张明', 'Zhang Ming', '2026-04-26 17:30', '2026-04-28 17:30', null, 'within'],
    ['sr-010', 'INV-2026-0426-070', '税率差异', 'Tax Rate Difference', '李华', 'Li Hua', '2026-04-26 19:00', '2026-04-27 19:00', null, 'within'],
    ['sr-011', 'INV-2026-0425-003', '价格差异', 'Price Difference', '刘伟', 'Liu Wei', '2026-04-25 08:00', '2026-04-26 08:00', '2026-04-25 20:00', 'completed'],
    ['sr-012', 'INV-2026-0424-010', 'PO无效', 'Invalid PO', '黄敏', 'Huang Min', '2026-04-24 10:00', '2026-04-26 10:00', null, 'warning'],
  ]
  for (const r of records) {
    runRun('INSERT OR IGNORE INTO sla_records (id,invoice_no,exception_type_zh,exception_type_en,assigned_to_zh,assigned_to_en,received_at,deadline_at,completed_at,status) VALUES (?,?,?,?,?,?,?,?,?,?)', r)
  }
}

function seedReviewRecords() {
  const records = [
    ['rr-001', 'INV-2026-0425-002', '发票日期', 'Invoice Date', '2026-04-2A', '2026-04-24', '李华', 'Li Hua', '2026-04-26 09:35', 'pending', '泰国供应商B', 'Thailand Supplier B'],
    ['rr-002', 'INV-2026-0425-002', '金额', 'Amount', '4580O', '45800', '李华', 'Li Hua', '2026-04-26 09:36', 'pending', '泰国供应商B', 'Thailand Supplier B'],
    ['rr-003', 'INV-2026-0425-004', '供应商税号', 'Supplier Tax ID', 'KH-TIN-9876S4', 'KH-TIN-987654', '陈伟', 'Chen Wei', '2026-04-26 10:30', 'pending', '柬埔寨供应商D', 'Cambodia Supplier D'],
    ['rr-004', 'INV-2026-0424-013', '供应商名称', 'Supplier Name', '越南供应A', '越南供应商A', '赵丽', 'Zhao Li', '2026-04-25 14:25', 'learned', '越南供应商A', 'Vietnam Supplier A'],
    ['rr-005', 'INV-2026-0423-014', '税率', 'Tax Rate', '1O%', '10%', '王芳', 'Wang Fang', '2026-04-24 09:20', 'learned', '越南供应商I', 'Vietnam Supplier I'],
    ['rr-006', 'INV-2026-0422-015', 'PO号', 'PO Number', 'PO-2026-O13O', 'PO-2026-0130', '李华', 'Li Hua', '2026-04-23 14:05', 'pending', '新加坡供应商H', 'Singapore Supplier H'],
    ['rr-007', 'INV-2026-0421-016', '金额', 'Amount', '2345OOOOO', '234500000', '陈伟', 'Chen Wei', '2026-04-22 11:35', 'ignored', '越南供应商F', 'Vietnam Supplier F'],
    ['rr-008', 'INV-2026-0420-017', '单价', 'Unit Price', '458O', '4580', '赵丽', 'Zhao Li', '2026-04-21 09:10', 'learned', '泰国供应商B', 'Thailand Supplier B'],
    ['rr-009', 'INV-2026-0419-018', '数量', 'Quantity', '1O', '10', '王芳', 'Wang Fang', '2026-04-20 15:30', 'pending', '新加坡供应商K', 'Singapore Supplier K'],
    ['rr-010', 'INV-2026-0418-019', '发票号码', 'Invoice No.', 'INV-2026-O418-O19', 'INV-2026-0418-019', '李华', 'Li Hua', '2026-04-19 10:00', 'learned', '泰国供应商G', 'Thailand Supplier G'],
    ['rr-011', 'INV-2026-0426-053', '金额', 'Amount', '98OO', '9800', '刘伟', 'Liu Wei', '2026-04-26 14:35', 'pending', '新加坡供应商H', 'Singapore Supplier H'],
    ['rr-012', 'INV-2026-0426-054', '税号', 'Tax ID', 'KH-TIN-7788S9', 'KH-TIN-778899', '陈伟', 'Chen Wei', '2026-04-26 14:50', 'pending', '柬埔寨供应商L', 'Cambodia Supplier L'],
    ['rr-013', 'INV-2026-0426-062', '发票号码', 'Invoice No.', 'INV-2026-0426-O62', 'INV-2026-0426-062', '赵丽', 'Zhao Li', '2026-04-26 16:50', 'pending', '新加坡供应商C', 'Singapore Supplier C'],
    ['rr-014', 'INV-2026-0426-067', 'GST号', 'GST Reg No.', 'SG-GST-M9876543B', 'SG-GST-M9876543B', '王芳', 'Wang Fang', '2026-04-26 18:05', 'pending', '新加坡供应商H', 'Singapore Supplier H'],
  ]
  for (const r of records) {
    runRun('INSERT OR IGNORE INTO review_records (id,invoice_no,field_name_zh,field_name_en,ocr_original,manual_correction,corrected_by_zh,corrected_by_en,corrected_at,status,supplier_name_zh,supplier_name_en) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)', r)
  }
}

function seedKnowledgeVersions() {
  const versions = [
    ['kv-001', 'v2.0.0', '2026-03-01', 500, 85.2, 'AI训练员', 'AI Trainer', 'history', JSON.stringify([{ sourceZh: '越南', sourceEn: 'Vietnam', count: 200 }, { sourceZh: '泰国', sourceEn: 'Thailand', count: 150 }, { sourceZh: '新加坡', sourceEn: 'Singapore', count: 100 }, { sourceZh: '其他', sourceEn: 'Others', count: 50 }]), JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 92 }, { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 88 }, { fieldZh: '金额', fieldEn: 'Amount', rate: 82 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 80 }, { fieldZh: '税号', fieldEn: 'Tax ID', rate: 84 }])],
    ['kv-002', 'v2.1.0', '2026-03-15', 750, 87.8, 'AI训练员', 'AI Trainer', 'history', JSON.stringify([{ sourceZh: '越南', sourceEn: 'Vietnam', count: 300 }, { sourceZh: '泰国', sourceEn: 'Thailand', count: 220 }, { sourceZh: '新加坡', sourceEn: 'Singapore', count: 150 }, { sourceZh: '其他', sourceEn: 'Others', count: 80 }]), JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 94 }, { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 90 }, { fieldZh: '金额', fieldEn: 'Amount', rate: 85 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 83 }, { fieldZh: '税号', fieldEn: 'Tax ID', rate: 87 }])],
    ['kv-003', 'v2.2.0', '2026-04-01', 980, 89.5, 'AI训练员', 'AI Trainer', 'history', JSON.stringify([{ sourceZh: '越南', sourceEn: 'Vietnam', count: 380 }, { sourceZh: '泰国', sourceEn: 'Thailand', count: 290 }, { sourceZh: '新加坡', sourceEn: 'Singapore', count: 200 }, { sourceZh: '其他', sourceEn: 'Others', count: 110 }]), JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 96 }, { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 92 }, { fieldZh: '金额', fieldEn: 'Amount', rate: 87 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 86 }, { fieldZh: '税号', fieldEn: 'Tax ID', rate: 89 }])],
    ['kv-004', 'v2.3.0', '2026-04-20', 1250, 91.2, 'AI训练员', 'AI Trainer', 'current', JSON.stringify([{ sourceZh: '越南', sourceEn: 'Vietnam', count: 480 }, { sourceZh: '泰国', sourceEn: 'Thailand', count: 370 }, { sourceZh: '新加坡', sourceEn: 'Singapore', count: 260 }, { sourceZh: '其他', sourceEn: 'Others', count: 140 }]), JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 97 }, { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 94 }, { fieldZh: '金额', fieldEn: 'Amount', rate: 89 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 88 }, { fieldZh: '税号', fieldEn: 'Tax ID', rate: 91 }])],
    ['kv-005', 'v1.0.0', '2026-01-15', 200, 72.5, 'AI训练员', 'AI Trainer', 'history', JSON.stringify([{ sourceZh: '越南', sourceEn: 'Vietnam', count: 100 }, { sourceZh: '泰国', sourceEn: 'Thailand', count: 60 }, { sourceZh: '新加坡', sourceEn: 'Singapore', count: 40 }]), JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 85 }, { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 78 }, { fieldZh: '金额', fieldEn: 'Amount', rate: 70 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 68 }, { fieldZh: '税号', fieldEn: 'Tax ID', rate: 72 }])],
    ['kv-006', 'v1.5.0', '2026-02-10', 350, 80.1, 'AI训练员', 'AI Trainer', 'history', JSON.stringify([{ sourceZh: '越南', sourceEn: 'Vietnam', count: 150 }, { sourceZh: '泰国', sourceEn: 'Thailand', count: 100 }, { sourceZh: '新加坡', sourceEn: 'Singapore', count: 70 }, { sourceZh: '其他', sourceEn: 'Others', count: 30 }]), JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 89 }, { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 84 }, { fieldZh: '金额', fieldEn: 'Amount', rate: 76 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 74 }, { fieldZh: '税号', fieldEn: 'Tax ID', rate: 80 }])],
    ['kv-007', 'v1.8.0', '2026-02-25', 420, 82.8, 'AI训练员', 'AI Trainer', 'history', JSON.stringify([{ sourceZh: '越南', sourceEn: 'Vietnam', count: 180 }, { sourceZh: '泰国', sourceEn: 'Thailand', count: 120 }, { sourceZh: '新加坡', sourceEn: 'Singapore', count: 80 }, { sourceZh: '其他', sourceEn: 'Others', count: 40 }]), JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 90 }, { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 86 }, { fieldZh: '金额', fieldEn: 'Amount', rate: 79 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 77 }, { fieldZh: '税号', fieldEn: 'Tax ID', rate: 82 }])],
    ['kv-008', 'v1.3.0', '2026-01-28', 280, 76.3, 'AI训练员', 'AI Trainer', 'history', JSON.stringify([{ sourceZh: '越南', sourceEn: 'Vietnam', count: 120 }, { sourceZh: '泰国', sourceEn: 'Thailand', count: 80 }, { sourceZh: '新加坡', sourceEn: 'Singapore', count: 50 }, { sourceZh: '其他', sourceEn: 'Others', count: 30 }]), JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 87 }, { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 80 }, { fieldZh: '金额', fieldEn: 'Amount', rate: 73 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 71 }, { fieldZh: '税号', fieldEn: 'Tax ID', rate: 75 }])],
    ['kv-009', 'v1.6.0', '2026-02-18', 380, 81.0, 'AI训练员', 'AI Trainer', 'history', JSON.stringify([{ sourceZh: '越南', sourceEn: 'Vietnam', count: 160 }, { sourceZh: '泰国', sourceEn: 'Thailand', count: 110 }, { sourceZh: '新加坡', sourceEn: 'Singapore', count: 75 }, { sourceZh: '其他', sourceEn: 'Others', count: 35 }]), JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 89 }, { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 85 }, { fieldZh: '金额', fieldEn: 'Amount', rate: 77 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 75 }, { fieldZh: '税号', fieldEn: 'Tax ID', rate: 81 }])],
    ['kv-010', 'v1.1.0', '2026-01-20', 230, 74.0, 'AI训练员', 'AI Trainer', 'history', JSON.stringify([{ sourceZh: '越南', sourceEn: 'Vietnam', count: 110 }, { sourceZh: '泰国', sourceEn: 'Thailand', count: 70 }, { sourceZh: '新加坡', sourceEn: 'Singapore', count: 50 }]), JSON.stringify([{ fieldZh: '发票号码', fieldEn: 'Invoice No.', rate: 86 }, { fieldZh: '发票日期', fieldEn: 'Invoice Date', rate: 79 }, { fieldZh: '金额', fieldEn: 'Amount', rate: 71 }, { fieldZh: '供应商名称', fieldEn: 'Supplier Name', rate: 69 }, { fieldZh: '税号', fieldEn: 'Tax ID', rate: 73 }])],
  ]
  for (const v of versions) {
    runRun('INSERT OR IGNORE INTO knowledge_versions (id,version,released_at,sample_count,accuracy,released_by_zh,released_by_en,status,sample_breakdown,accuracy_details) VALUES (?,?,?,?,?,?,?,?,?,?)', v)
  }
}

function seedTrainingJobs() {
  const jobs = [
    ['tj-001', '全市场样本集', 'All Markets Dataset', 'idle', 0, 91.2, null, null, null, 156],
    ['tj-002', '越南市场样本集', 'Vietnam Dataset', 'completed', 100, 89.5, 91.8, '2026-04-20 09:00', '2026-04-20 11:30', 480],
    ['tj-003', '泰国市场样本集', 'Thailand Dataset', 'completed', 100, 87.2, 89.0, '2026-04-18 14:00', '2026-04-18 16:00', 370],
    ['tj-004', '新加坡市场样本集', 'Singapore Dataset', 'failed', 67, 90.1, null, '2026-04-22 10:00', null, 260],
    ['tj-005', '柬埔寨市场样本集', 'Cambodia Dataset', 'completed', 100, 84.5, 86.3, '2026-04-15 09:00', '2026-04-15 10:30', 150],
    ['tj-006', '老挝市场样本集', 'Laos Dataset', 'completed', 100, 82.0, 84.1, '2026-04-12 09:00', '2026-04-12 10:00', 120],
    ['tj-007', 'PO发票样本集', 'PO Invoice Dataset', 'completed', 100, 90.5, 92.3, '2026-04-10 14:00', '2026-04-10 16:30', 800],
    ['tj-008', '非PO发票样本集', 'Non-PO Invoice Dataset', 'completed', 100, 78.2, 81.5, '2026-04-08 09:00', '2026-04-08 11:00', 200],
    ['tj-009', 'SOA对账单样本集', 'SOA Statement Dataset', 'idle', 0, 75.0, null, null, null, 80],
    ['tj-010', '全市场增量集', 'All Markets Incremental', 'training', 45, 91.2, null, '2026-04-26 08:00', null, 350],
    ['tj-011', '价格差异样本集', 'Price Diff Dataset', 'completed', 100, 88.0, 90.2, '2026-04-05 09:00', '2026-04-05 11:00', 300],
  ]
  for (const j of jobs) {
    runRun('INSERT OR IGNORE INTO training_jobs (id,dataset_zh,dataset_en,status,progress,old_accuracy,new_accuracy,started_at,completed_at,sample_count) VALUES (?,?,?,?,?,?,?,?,?,?)', j)
  }
}

function seedChatMessages() {
  const messages = [
    ['cm-001', 'user', '创建一个规则：当越南市场的发票金额超过500,000 VND时，自动路由到采购部审批', 'Create a rule: when Vietnam market invoice amount exceeds 500,000 VND, auto-route to Procurement for approval', '2026-04-26 10:00', null],
    ['cm-002', 'assistant', '已生成异常路由规则配置，请确认：', 'Generated exception routing rule config, please confirm:', '2026-04-26 10:01', JSON.stringify({ type: 'exception_route', market: 'vn', threshold: 500000, targetQueue: 'Procurement', requiresApproval: true })],
    ['cm-003', 'user', '修改新加坡市场的匹配规则，将价格容差从5%调整为3%', 'Modify Singapore market matching rule, adjust price tolerance from 5% to 3%', '2026-04-26 10:05', null],
    ['cm-004', 'assistant', '已生成匹配规则修改配置，请确认：', 'Generated matching rule modification config, please confirm:', '2026-04-26 10:06', JSON.stringify({ type: 'match_rule', market: 'sg', field: 'priceTolerance', oldValue: 5, newValue: 3 })],
    ['cm-005', 'user', '查看当前所有异常路由规则', 'View all current exception routing rules', '2026-04-26 11:00', null],
    ['cm-006', 'assistant', '当前共有6条异常路由规则，其中5条已启用：', 'There are currently 6 exception routing rules, 5 of which are enabled:', '2026-04-26 11:01', JSON.stringify({ type: 'exception_route_list', count: 6, enabled: 5 })],
    ['cm-007', 'user', '将柬埔寨市场的价格容差从10%调整为8%', 'Adjust Cambodia market price tolerance from 10% to 8%', '2026-04-26 13:00', null],
    ['cm-008', 'assistant', '已生成匹配规则修改配置，请确认：', 'Generated matching rule modification config, please confirm:', '2026-04-26 13:01', JSON.stringify({ type: 'match_rule', market: 'kh', field: 'priceTolerance', oldValue: 10, newValue: 8 })],
    ['cm-009', 'user', '添加一条新的SLA规则：重复发票异常，目标处理时间2小时', 'Add a new SLA rule: duplicate invoice exception, target processing time 2 hours', '2026-04-26 14:00', null],
    ['cm-010', 'assistant', '已生成SLA规则配置，请确认：', 'Generated SLA rule config, please confirm:', '2026-04-26 14:01', JSON.stringify({ type: 'sla_rule', exceptionType: 'duplicate_invoice', targetHours: 2, warningHours: 1, reminderMethod: 'both' })],
    ['cm-011', 'user', '导出本月所有异常发票清单', 'Export all exception invoices for this month', '2026-04-26 15:00', null],
    ['cm-012', 'assistant', '已生成导出任务，共3条异常发票记录，请确认导出格式：', 'Export task generated, 3 exception invoice records in total, please confirm export format:', '2026-04-26 15:01', JSON.stringify({ type: 'export', category: 'exception_invoices', count: 3, formats: ['xlsx', 'csv'] })],
  ]
  for (const m of messages) {
    runRun('INSERT OR IGNORE INTO chat_messages (id,role,content_zh,content_en,timestamp,config_preview) VALUES (?,?,?,?,?,?)', m)
  }
}

function seedAuditLogs() {
  const logs = [
    ['al-001', '2026-04-26 11:30:00', '李华', 'Li Hua', 'approve', 'invoice', 'inv-003', '审批通过发票 INV-2026-0425-003', 'Approved invoice INV-2026-0425-003', '192.168.1.101'],
    ['al-002', '2026-04-26 11:00:00', '王芳', 'Wang Fang', 'modify', 'invoice', 'inv-002', '修正发票 INV-2026-0425-002 金额字段', 'Corrected invoice INV-2026-0425-002 amount field', '192.168.1.102'],
    ['al-003', '2026-04-26 10:30:00', '陈伟', 'Chen Wei', 'classify', 'invoice', 'inv-004', '分类发票 INV-2026-0425-004 为非PO发票', 'Classified invoice INV-2026-0425-004 as Non-PO', '192.168.1.103'],
    ['al-004', '2026-04-26 10:00:00', '张明', 'Zhang Ming', 'reject', 'invoice', 'inv-008', '拒绝发票 INV-2026-0425-008', 'Rejected invoice INV-2026-0425-008', '192.168.1.100'],
    ['al-005', '2026-04-25 16:00:00', '系统管理员', 'System Admin', 'post', 'invoice', 'inv-011', '过账发票 INV-2026-0424-011 到D365', 'Posted invoice INV-2026-0424-011 to D365', '10.0.0.1'],
    ['al-006', '2026-04-25 14:00:00', '赵丽', 'Zhao Li', 'export', 'report', 'rpt-001', '导出4月发票处理报表', 'Exported April invoice processing report', '192.168.1.104'],
    ['al-007', '2026-04-25 09:00:00', '系统管理员', 'System Admin', 'sync', 'supplier', 'sup-001', '从D365同步供应商数据', 'Synced supplier data from D365', '10.0.0.1'],
    ['al-008', '2026-04-24 08:30:00', '系统管理员', 'System Admin', 'login', 'system', 'sys-001', '管理员登录系统', 'Admin logged in', '10.0.0.1'],
    ['al-009', '2026-04-26 15:00:00', '陈伟', 'Chen Wei', 'approve', 'invoice', 'inv-057', '审批通过发票 INV-2026-0426-057', 'Approved invoice INV-2026-0426-057', '192.168.1.103'],
    ['al-010', '2026-04-26 14:30:00', '刘伟', 'Liu Wei', 'modify', 'invoice', 'inv-053', '修正发票 INV-2026-0426-053 金额字段', 'Corrected invoice INV-2026-0426-053 amount field', '192.168.1.105'],
    ['al-011', '2026-04-26 13:00:00', '黄敏', 'Huang Min', 'classify', 'invoice', 'inv-061', '分类发票 INV-2026-0426-061 为非PO发票', 'Classified invoice INV-2026-0426-061 as Non-PO', '192.168.1.106'],
    ['al-012', '2026-04-26 12:00:00', '张明', 'Zhang Ming', 'reject', 'invoice', 'inv-037', '拒绝发票 INV-2026-0404-037', 'Rejected invoice INV-2026-0404-037', '192.168.1.100'],
    ['al-013', '2026-04-25 17:00:00', '系统管理员', 'System Admin', 'post', 'invoice', 'inv-031', '过账发票 INV-2026-0410-031 到D365', 'Posted invoice INV-2026-0410-031 to D365', '10.0.0.1'],
    ['al-014', '2026-04-25 11:00:00', '李华', 'Li Hua', 'export', 'report', 'rpt-002', '导出3月SOA对账报表', 'Exported March SOA reconciliation report', '192.168.1.101'],
    ['al-015', '2026-04-24 16:00:00', '王芳', 'Wang Fang', 'modify', 'supplier', 'sup-003', '更新供应商 新加坡供应商C 的GST号', 'Updated supplier Singapore Supplier C GST number', '192.168.1.102'],
  ]
  for (const l of logs) {
    runRun('INSERT OR IGNORE INTO audit_logs (id,timestamp,user_zh,user_en,action_type,object_type,object_id,detail,detail_en,ip_address) VALUES (?,?,?,?,?,?,?,?,?,?)', l)
  }
}

function seedSoaSummaries() {
  const summaries = [
    ['soa-001', '越南供应商A', 'Vietnam Supplier A', '2026-03', 375000000, 372000000, 3000000, 'VND', 'has_diff'],
    ['soa-002', '泰国供应商B', 'Thailand Supplier B', '2026-03', 137400, 137400, 0, 'THB', 'matched'],
    ['soa-003', '新加坡供应商C', 'Singapore Supplier C', '2026-03', 9751.5, 9500, 251.5, 'SGD', 'has_diff'],
    ['soa-004', '柬埔寨供应商D', 'Cambodia Supplier D', '2026-03', 26700000, 26700000, 0, 'KHR', 'matched'],
    ['soa-005', '老挝供应商E', 'Laos Supplier E', '2026-03', 56700000, 56700000, 0, 'LAK', 'matched'],
    ['soa-006', '越南供应商F', 'Vietnam Supplier F', '2026-03', 189000000, 186500000, 2500000, 'VND', 'has_diff'],
    ['soa-007', '泰国供应商G', 'Thailand Supplier G', '2026-03', 89000, 89000, 0, 'THB', 'matched'],
    ['soa-008', '新加坡供应商H', 'Singapore Supplier H', '2026-03', 15680, 15200, 480, 'SGD', 'has_diff'],
    ['soa-009', '越南供应商I', 'Vietnam Supplier I', '2026-02', 456000000, 456000000, 0, 'VND', 'matched'],
    ['soa-010', '柬埔寨供应商L', 'Cambodia Supplier L', '2026-02', 34500000, 34200000, 300000, 'KHR', 'has_diff'],
    ['soa-011', '泰国供应商J', 'Thailand Supplier J', '2026-02', 234000, 234000, 0, 'THB', 'matched'],
    ['soa-012', '新加坡供应商K', 'Singapore Supplier K', '2026-02', 67800, 67800, 0, 'SGD', 'matched'],
  ]
  for (const s of summaries) {
    runRun('INSERT OR IGNORE INTO soa_summaries (id,supplier_name,supplier_name_en,period,system_total,soa_total,difference,currency,status) VALUES (?,?,?,?,?,?,?,?,?)', s)
  }
}

function seedSoaDiffDetails() {
  const details = [
    ['sdd-001', 'soa-001', 'INV-2026-0315-001', 125000000, 122000000, 3000000, 'VND', 'amount_mismatch', 'inv-001', 'pending_match', '2026-03-15', '2026-03-31', 0],
    ['sdd-002', 'soa-001', 'INV-2026-0320-002', 50000000, 50000000, 0, 'VND', 'missing_invoice', null, 'not_found', '2026-03-20', '2026-03-31', 1],
    ['sdd-003', 'soa-003', 'INV-2026-0310-003', 3250.5, 3000, 250.5, 'SGD', 'amount_mismatch', 'inv-003', 'pending_approval', '2026-03-10', '2026-03-31', 0],
    ['sdd-004', 'soa-003', 'INV-2026-0305-004', 6500, 6500, 0, 'SGD', 'paid_not_marked', 'inv-009', 'paid', '2026-03-05', '2026-03-31', 0],
    ['sdd-005', 'soa-001', 'INV-2026-0325-005', 250000000, 250000000, 0, 'VND', 'missing_invoice', null, 'not_found', '2026-03-25', '2026-03-31', 1],
    ['sdd-006', 'soa-006', 'INV-2026-0312-006', 89000000, 87500000, 1500000, 'VND', 'amount_mismatch', 'inv-006', 'pending_match', '2026-03-12', '2026-03-31', 0],
    ['sdd-007', 'soa-006', 'INV-2026-0322-007', 100000000, 99000000, 1000000, 'VND', 'amount_mismatch', null, 'not_found', '2026-03-22', '2026-03-31', 1],
    ['sdd-008', 'soa-008', 'INV-2026-0308-008', 9200, 8800, 400, 'SGD', 'amount_mismatch', 'inv-008', 'rejected', '2026-03-08', '2026-03-31', 0],
    ['sdd-009', 'soa-008', 'INV-2026-0318-009', 6480, 6400, 80, 'SGD', 'paid_not_marked', 'inv-033', 'paid', '2026-03-18', '2026-03-31', 0],
    ['sdd-010', 'soa-010', 'INV-2026-0210-010', 23400000, 23100000, 300000, 'KHR', 'amount_mismatch', 'inv-012', 'paid', '2026-02-10', '2026-02-28', 0],
    ['sdd-011', 'soa-010', 'INV-2026-0220-011', 11100000, 11100000, 0, 'KHR', 'missing_invoice', null, 'not_found', '2026-02-20', '2026-02-28', 1],
  ]
  for (const d of details) {
    runRun('INSERT OR IGNORE INTO soa_diff_details (id,soa_summary_id,invoice_no,soa_amount,platform_amount,diff_amount,currency,diff_type,linked_invoice_id,linked_invoice_status,invoice_date,soa_date,is_unpaid) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)', d)
  }
}

console.log('Seeding database...')

seedSuppliers()
seedTemplates()
seedInvoices()
seedLineItems()
seedMatchRules()
seedMarketRules()
seedUsers()
seedRiskControl()
seedDataSources()
seedExceptionRoutes()
seedIntegrationServices()
seedFailedQueue()
seedSlaRules()
seedSlaRecords()
seedReviewRecords()
seedKnowledgeVersions()
seedTrainingJobs()
seedChatMessages()
seedAuditLogs()
seedSoaSummaries()
seedSoaDiffDetails()

saveDb()
console.log('Database seeded successfully!')
closeDb()
