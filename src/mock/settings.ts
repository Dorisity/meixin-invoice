import type {
  Supplier,
  InvoiceTemplate,
  MatchRuleConfig,
  SystemUser,
  MarketRule,
  RiskControlConfig,
  DataSource,
  ExceptionRoute,
  IntegrationService,
  FailedQueueItem,
  SlaRule,
  SlaRecord,
} from '@/types'

export const suppliersData: Supplier[] = [
  { id: 'sup-001', code: 'VNM-001', nameZh: '越南咖啡豆供应商', nameEn: 'Vietnam Coffee Beans Co., Ltd', taxId: '0101234567-8', alias: 'VCB', templateId: 'tpl-001', templateNameZh: '越南增值税发票模板', templateNameEn: 'Vietnam VAT Invoice Template', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active', lastSyncAt: '2026-04-26 08:30', market: 'vn', marketLabelZh: '越南', marketLabelEn: 'Vietnam' },
  { id: 'sup-002', code: 'THA-001', nameZh: '泰国食品供应公司', nameEn: 'Thai Food Supply Co., Ltd', taxId: 'TH-1234567890123', alias: 'TFS', templateId: 'tpl-002', templateNameZh: '泰国税务发票模板', templateNameEn: 'Thailand Tax Invoice Template', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active', lastSyncAt: '2026-04-26 08:30', market: 'th', marketLabelZh: '泰国', marketLabelEn: 'Thailand' },
  { id: 'sup-003', code: 'SGP-001', nameZh: '新加坡包装材料公司', nameEn: 'SG Packaging Materials Pte Ltd', taxId: 'SG-M1234567A', alias: 'SGPM', templateId: 'tpl-003', templateNameZh: '新加坡GST发票模板', templateNameEn: 'Singapore GST Invoice Template', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active', lastSyncAt: '2026-04-26 08:30', market: 'sg', marketLabelZh: '新加坡', marketLabelEn: 'Singapore' },
  { id: 'sup-004', code: 'KHM-001', nameZh: '柬埔寨农产品公司', nameEn: 'Cambodia Agri Products Co., Ltd', taxId: 'KH-GDT-1234567', alias: 'CAP', templateId: null, templateNameZh: null, templateNameEn: null, status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active', lastSyncAt: '2026-04-25 14:00', market: 'kh', marketLabelZh: '柬埔寨', marketLabelEn: 'Cambodia' },
  { id: 'sup-005', code: 'LAO-001', nameZh: '老挝茶叶供应商', nameEn: 'Laos Tea Suppliers Co., Ltd', taxId: 'LA-TIN-123456789', alias: 'LTS', templateId: null, templateNameZh: null, templateNameEn: null, status: 'inactive', statusLabelZh: '禁用', statusLabelEn: 'Inactive', lastSyncAt: '2026-04-24 10:00', market: 'la', marketLabelZh: '老挝', marketLabelEn: 'Laos' },
  { id: 'sup-006', code: 'VNM-002', nameZh: '越南速溶咖啡公司', nameEn: 'Vietnam Instant Coffee JSC', taxId: '0109876543-2', alias: 'VIC', templateId: 'tpl-001', templateNameZh: '越南增值税发票模板', templateNameEn: 'Vietnam VAT Invoice Template', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active', lastSyncAt: '2026-04-26 08:30', market: 'vn', marketLabelZh: '越南', marketLabelEn: 'Vietnam' },
  { id: 'sup-007', code: 'THA-002', nameZh: '泰国乳制品供应商', nameEn: 'Thai Dairy Products Co., Ltd', taxId: 'TH-9876543210987', alias: 'TDP', templateId: 'tpl-002', templateNameZh: '泰国税务发票模板', templateNameEn: 'Thailand Tax Invoice Template', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active', lastSyncAt: '2026-04-26 08:30', market: 'th', marketLabelZh: '泰国', marketLabelEn: 'Thailand' },
  { id: 'sup-008', code: 'SGP-002', nameZh: '新加坡设备维修公司', nameEn: 'SG Equipment Maintenance Pte Ltd', taxId: 'SG-M7654321B', alias: 'SGEM', templateId: 'tpl-003', templateNameZh: '新加坡GST发票模板', templateNameEn: 'Singapore GST Invoice Template', status: 'inactive', statusLabelZh: '禁用', statusLabelEn: 'Inactive', lastSyncAt: '2026-04-23 16:00', market: 'sg', marketLabelZh: '新加坡', marketLabelEn: 'Singapore' },
]

export const invoiceTemplatesData: InvoiceTemplate[] = [
  {
    id: 'tpl-001', nameZh: '越南增值税发票模板', nameEn: 'Vietnam VAT Invoice Template',
    supplierId: null, supplierNameZh: null, supplierNameEn: null,
    fieldMappings: [
      { invoiceFieldZh: 'Mã số thuế', invoiceFieldEn: 'Tax Code', systemFieldZh: '税号', systemFieldEn: 'Tax ID' },
      { invoiceFieldZh: 'Số hóa đơn', invoiceFieldEn: 'Invoice No.', systemFieldZh: '发票号码', systemFieldEn: 'Invoice No.' },
      { invoiceFieldZh: 'Ngày hóa đơn', invoiceFieldEn: 'Invoice Date', systemFieldZh: '发票日期', systemFieldEn: 'Invoice Date' },
      { invoiceFieldZh: 'Tên hàng hóa', invoiceFieldEn: 'Item Name', systemFieldZh: '商品名称', systemFieldEn: 'Item Name' },
      { invoiceFieldZh: 'Đơn giá', invoiceFieldEn: 'Unit Price', systemFieldZh: '单价', systemFieldEn: 'Unit Price' },
      { invoiceFieldZh: 'Thuế suất', invoiceFieldEn: 'Tax Rate', systemFieldZh: '税率', systemFieldEn: 'Tax Rate' },
    ],
    version: 'v2.1', updatedAt: '2026-04-20',
  },
  {
    id: 'tpl-002', nameZh: '泰国税务发票模板', nameEn: 'Thailand Tax Invoice Template',
    supplierId: null, supplierNameZh: null, supplierNameEn: null,
    fieldMappings: [
      { invoiceFieldZh: 'เลขประจำตัวผู้เสียภาษี', invoiceFieldEn: 'Tax ID', systemFieldZh: '税号', systemFieldEn: 'Tax ID' },
      { invoiceFieldZh: 'เลขที่ใบกำกับภาษี', invoiceFieldEn: 'Invoice No.', systemFieldZh: '发票号码', systemFieldEn: 'Invoice No.' },
      { invoiceFieldZh: 'วันที่', invoiceFieldEn: 'Date', systemFieldZh: '发票日期', systemFieldEn: 'Invoice Date' },
      { invoiceFieldZh: 'รายการ', invoiceFieldEn: 'Description', systemFieldZh: '商品名称', systemFieldEn: 'Item Name' },
      { invoiceFieldZh: 'จำนวนเงิน', invoiceFieldEn: 'Amount', systemFieldZh: '金额', systemFieldEn: 'Amount' },
    ],
    version: 'v1.3', updatedAt: '2026-04-15',
  },
  {
    id: 'tpl-003', nameZh: '新加坡GST发票模板', nameEn: 'Singapore GST Invoice Template',
    supplierId: null, supplierNameZh: null, supplierNameEn: null,
    fieldMappings: [
      { invoiceFieldZh: 'GST Reg No.', invoiceFieldEn: 'GST Reg No.', systemFieldZh: 'GST注册号', systemFieldEn: 'GST Reg No.' },
      { invoiceFieldZh: 'Invoice No.', invoiceFieldEn: 'Invoice No.', systemFieldZh: '发票号码', systemFieldEn: 'Invoice No.' },
      { invoiceFieldZh: 'Date', invoiceFieldEn: 'Date', systemFieldZh: '发票日期', systemFieldEn: 'Invoice Date' },
      { invoiceFieldZh: 'Description', invoiceFieldEn: 'Description', systemFieldZh: '商品名称', systemFieldEn: 'Item Name' },
      { invoiceFieldZh: 'Amount', invoiceFieldEn: 'Amount', systemFieldZh: '金额', systemFieldEn: 'Amount' },
    ],
    version: 'v1.0', updatedAt: '2026-04-10',
  },
]

export const matchRuleConfigsData: MatchRuleConfig[] = [
  {
    market: 'sg', marketLabelZh: '新加坡', marketLabelEn: 'Singapore',
    matchFields: [
      { field: 'po_no', labelZh: 'PO号', labelEn: 'PO No.', enabled: true },
      { field: 'unit_price', labelZh: '单价', labelEn: 'Unit Price', enabled: true },
      { field: 'quantity', labelZh: '数量', labelEn: 'Quantity', enabled: true },
      { field: 'amount', labelZh: '金额', labelEn: 'Amount', enabled: true },
      { field: 'tax_rate', labelZh: '税率', labelEn: 'Tax Rate', enabled: true },
    ],
    priceTolerance: 5, quantityTolerance: 10, amountTolerance: 50, autoMatchThreshold: 90,
  },
  {
    market: 'th', marketLabelZh: '泰国', marketLabelEn: 'Thailand',
    matchFields: [
      { field: 'po_no', labelZh: 'PO号', labelEn: 'PO No.', enabled: true },
      { field: 'unit_price', labelZh: '单价', labelEn: 'Unit Price', enabled: true },
      { field: 'quantity', labelZh: '数量', labelEn: 'Quantity', enabled: true },
      { field: 'amount', labelZh: '金额', labelEn: 'Amount', enabled: true },
      { field: 'tax_rate', labelZh: '税率', labelEn: 'Tax Rate', enabled: false },
    ],
    priceTolerance: 3, quantityTolerance: 5, amountTolerance: 100, autoMatchThreshold: 85,
  },
  {
    market: 'vn', marketLabelZh: '越南', marketLabelEn: 'Vietnam',
    matchFields: [
      { field: 'po_no', labelZh: 'PO号', labelEn: 'PO No.', enabled: true },
      { field: 'unit_price', labelZh: '单价', labelEn: 'Unit Price', enabled: true },
      { field: 'quantity', labelZh: '数量', labelEn: 'Quantity', enabled: true },
      { field: 'amount', labelZh: '金额', labelEn: 'Amount', enabled: false },
      { field: 'tax_rate', labelZh: '税率', labelEn: 'Tax Rate', enabled: true },
    ],
    priceTolerance: 5, quantityTolerance: 10, amountTolerance: 200, autoMatchThreshold: 90,
  },
  {
    market: 'kh', marketLabelZh: '柬埔寨', marketLabelEn: 'Cambodia',
    matchFields: [
      { field: 'po_no', labelZh: 'PO号', labelEn: 'PO No.', enabled: true },
      { field: 'unit_price', labelZh: '单价', labelEn: 'Unit Price', enabled: true },
      { field: 'quantity', labelZh: '数量', labelEn: 'Quantity', enabled: true },
      { field: 'amount', labelZh: '金额', labelEn: 'Amount', enabled: true },
      { field: 'tax_rate', labelZh: '税率', labelEn: 'Tax Rate', enabled: true },
    ],
    priceTolerance: 5, quantityTolerance: 10, amountTolerance: 50, autoMatchThreshold: 85,
  },
  {
    market: 'la', marketLabelZh: '老挝', marketLabelEn: 'Laos',
    matchFields: [
      { field: 'po_no', labelZh: 'PO号', labelEn: 'PO No.', enabled: true },
      { field: 'unit_price', labelZh: '单价', labelEn: 'Unit Price', enabled: true },
      { field: 'quantity', labelZh: '数量', labelEn: 'Quantity', enabled: false },
      { field: 'amount', labelZh: '金额', labelEn: 'Amount', enabled: true },
      { field: 'tax_rate', labelZh: '税率', labelEn: 'Tax Rate', enabled: false },
    ],
    priceTolerance: 8, quantityTolerance: 15, amountTolerance: 100, autoMatchThreshold: 80,
  },
]

export const systemUsersData: SystemUser[] = [
  { id: 'usr-001', username: 'zhang.ming', nameZh: '张明', nameEn: 'Zhang Ming', departmentZh: '财务部', departmentEn: 'Finance', email: 'zhang.ming@maxxcoffee.com', roles: [{ id: 'role-ap', labelZh: 'AP处理员', labelEn: 'AP Processor' }], dataPermissionZh: '全部市场', dataPermissionEn: 'All Markets', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' },
  { id: 'usr-002', username: 'li.wen', nameZh: '李文', nameEn: 'Li Wen', departmentZh: '财务部', departmentEn: 'Finance', email: 'li.wen@maxxcoffee.com', roles: [{ id: 'role-ap-review', labelZh: 'AP审核员', labelEn: 'AP Reviewer' }], dataPermissionZh: '新加坡、泰国', dataPermissionEn: 'Singapore, Thailand', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' },
  { id: 'usr-003', username: 'wang.fang', nameZh: '王芳', nameEn: 'Wang Fang', departmentZh: '财务部', departmentEn: 'Finance', email: 'wang.fang@maxxcoffee.com', roles: [{ id: 'role-fin-mgr', labelZh: '财务主管', labelEn: 'Finance Manager' }], dataPermissionZh: '全部市场', dataPermissionEn: 'All Markets', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' },
  { id: 'usr-004', username: 'chen.hui', nameZh: '陈辉', nameEn: 'Chen Hui', departmentZh: '采购部', departmentEn: 'Procurement', email: 'chen.hui@maxxcoffee.com', roles: [{ id: 'role-proc', labelZh: '采购部门', labelEn: 'Procurement' }], dataPermissionZh: '越南、柬埔寨', dataPermissionEn: 'Vietnam, Cambodia', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' },
  { id: 'usr-005', username: 'admin', nameZh: '系统管理员', nameEn: 'System Admin', departmentZh: 'IT部', departmentEn: 'IT', email: 'admin@maxxcoffee.com', roles: [{ id: 'role-sys-admin', labelZh: '系统管理员', labelEn: 'System Admin' }], dataPermissionZh: '全部市场', dataPermissionEn: 'All Markets', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' },
  { id: 'usr-006', username: 'ai.trainer', nameZh: 'AI训练员', nameEn: 'AI Trainer', departmentZh: 'IT部', departmentEn: 'IT', email: 'ai.trainer@maxxcoffee.com', roles: [{ id: 'role-ai-trainer', labelZh: 'AI训练员', labelEn: 'AI Trainer' }], dataPermissionZh: '全部市场', dataPermissionEn: 'All Markets', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' },
  { id: 'usr-007', username: 'nguyen.van', nameZh: '阮文', nameEn: 'Nguyen Van', departmentZh: '越南财务部', departmentEn: 'Vietnam Finance', email: 'nguyen.van@maxxcoffee.com', roles: [{ id: 'role-ap', labelZh: 'AP处理员', labelEn: 'AP Processor' }, { id: 'role-ap-review', labelZh: 'AP审核员', labelEn: 'AP Reviewer' }], dataPermissionZh: '越南', dataPermissionEn: 'Vietnam', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' },
  { id: 'usr-008', username: 'somsak.k', nameZh: '颂萨', nameEn: 'Somsak K.', departmentZh: '泰国财务部', departmentEn: 'Thailand Finance', email: 'somsak.k@maxxcoffee.com', roles: [{ id: 'role-ap', labelZh: 'AP处理员', labelEn: 'AP Processor' }], dataPermissionZh: '泰国', dataPermissionEn: 'Thailand', status: 'inactive', statusLabelZh: '禁用', statusLabelEn: 'Inactive' },
]

export const allRoles = [
  { id: 'role-ap', labelZh: 'AP处理员', labelEn: 'AP Processor' },
  { id: 'role-ap-review', labelZh: 'AP审核员', labelEn: 'AP Reviewer' },
  { id: 'role-fin-mgr', labelZh: '财务主管', labelEn: 'Finance Manager' },
  { id: 'role-proc', labelZh: '采购部门', labelEn: 'Procurement' },
  { id: 'role-sys-admin', labelZh: '系统管理员', labelEn: 'System Admin' },
  { id: 'role-ai-trainer', labelZh: 'AI训练员', labelEn: 'AI Trainer' },
]

export const marketRulesData: MarketRule[] = [
  {
    id: 'mr-sg', market: 'sg', marketLabelZh: '新加坡', marketLabelEn: 'Singapore',
    currency: 'SGD', currencyLabelZh: '新加坡元', currencyLabelEn: 'Singapore Dollar',
    taxRate: 8, taxLabelZh: 'GST 8%', taxLabelEn: 'GST 8%',
    dateFormat: 'DD/MM/YYYY',
    specialRequirementZh: '需要GST注册号', specialRequirementEn: 'GST Registration No. required',
    requiredFields: [
      { field: 'gst_reg_no', labelZh: 'GST注册号', labelEn: 'GST Reg No.', required: true },
      { field: 'invoice_no', labelZh: '发票号码', labelEn: 'Invoice No.', required: true },
      { field: 'supplier_name', labelZh: '供应商名称', labelEn: 'Supplier Name', required: true },
      { field: 'amount', labelZh: '金额', labelEn: 'Amount', required: true },
      { field: 'tax_amount', labelZh: '税额', labelEn: 'Tax Amount', required: true },
    ],
  },
  {
    id: 'mr-th', market: 'th', marketLabelZh: '泰国', marketLabelEn: 'Thailand',
    currency: 'THB', currencyLabelZh: '泰铢', currencyLabelEn: 'Thai Baht',
    taxRate: 7, taxLabelZh: 'VAT 7%', taxLabelEn: 'VAT 7%',
    dateFormat: 'DD/MM/YYYY',
    specialRequirementZh: '需要买卖双方VAT号', specialRequirementEn: 'Buyer & Seller VAT No. required',
    requiredFields: [
      { field: 'seller_vat', labelZh: '卖方VAT号', labelEn: 'Seller VAT No.', required: true },
      { field: 'buyer_vat', labelZh: '买方VAT号', labelEn: 'Buyer VAT No.', required: true },
      { field: 'invoice_no', labelZh: '发票号码', labelEn: 'Invoice No.', required: true },
      { field: 'amount', labelZh: '金额', labelEn: 'Amount', required: true },
    ],
  },
  {
    id: 'mr-vn', market: 'vn', marketLabelZh: '越南', marketLabelEn: 'Vietnam',
    currency: 'VND', currencyLabelZh: '越南盾', currencyLabelEn: 'Vietnamese Dong',
    taxRate: 10, taxLabelZh: 'VAT 10%', taxLabelEn: 'VAT 10%',
    dateFormat: 'DD/MM/YYYY',
    specialRequirementZh: '需要税码和数字签名', specialRequirementEn: 'Tax code & digital signature required',
    requiredFields: [
      { field: 'tax_code', labelZh: '税码', labelEn: 'Tax Code', required: true },
      { field: 'digital_sig', labelZh: '数字签名', labelEn: 'Digital Signature', required: true },
      { field: 'invoice_no', labelZh: '发票号码', labelEn: 'Invoice No.', required: true },
      { field: 'supplier_name', labelZh: '供应商名称', labelEn: 'Supplier Name', required: true },
      { field: 'amount', labelZh: '金额', labelEn: 'Amount', required: true },
    ],
  },
  {
    id: 'mr-kh', market: 'kh', marketLabelZh: '柬埔寨', marketLabelEn: 'Cambodia',
    currency: 'KHR', currencyLabelZh: '瑞尔', currencyLabelEn: 'Cambodian Riel',
    taxRate: 10, taxLabelZh: 'VAT 10%', taxLabelEn: 'VAT 10%',
    dateFormat: 'DD/MM/YYYY',
    specialRequirementZh: '需要税号', specialRequirementEn: 'Tax ID required',
    requiredFields: [
      { field: 'tax_id', labelZh: '税号', labelEn: 'Tax ID', required: true },
      { field: 'invoice_no', labelZh: '发票号码', labelEn: 'Invoice No.', required: true },
      { field: 'amount', labelZh: '金额', labelEn: 'Amount', required: true },
    ],
  },
  {
    id: 'mr-la', market: 'la', marketLabelZh: '老挝', marketLabelEn: 'Laos',
    currency: 'LAK', currencyLabelZh: '基普', currencyLabelEn: 'Lao Kip',
    taxRate: 0, taxLabelZh: '无增值税', taxLabelEn: 'No VAT',
    dateFormat: 'DD/MM/YYYY',
    specialRequirementZh: '需要税局系统上报', specialRequirementEn: 'Tax bureau system reporting required',
    requiredFields: [
      { field: 'invoice_no', labelZh: '发票号码', labelEn: 'Invoice No.', required: true },
      { field: 'supplier_name', labelZh: '供应商名称', labelEn: 'Supplier Name', required: true },
      { field: 'amount', labelZh: '金额', labelEn: 'Amount', required: true },
    ],
  },
]

export const riskControlDefaults: RiskControlConfig = {
  autoPostThreshold: 10000,
  highRiskApprovalThreshold: 50000,
  creditNoteThreshold: 5000,
  confidenceThreshold: 90,
  sampleAuditRate: 5,
}

export const dataSourcesData: DataSource[] = [
  { id: 'ds-001', nameZh: '越南共享邮箱', nameEn: 'Vietnam Shared Mailbox', type: 'email', typeLabelZh: '邮箱', typeLabelEn: 'Email', path: 'ap-vietnam@maxxcoffee.com', market: 'vn', marketLabelZh: '越南', marketLabelEn: 'Vietnam', frequency: '5', frequencyLabelZh: '每5分钟', frequencyLabelEn: 'Every 5 min', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' },
  { id: 'ds-002', nameZh: '泰国SharePoint', nameEn: 'Thailand SharePoint', type: 'sharepoint', typeLabelZh: 'SharePoint', typeLabelEn: 'SharePoint', path: 'https://maxx.sharepoint.com/sites/th-invoices', market: 'th', marketLabelZh: '泰国', marketLabelEn: 'Thailand', frequency: '10', frequencyLabelZh: '每10分钟', frequencyLabelEn: 'Every 10 min', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' },
  { id: 'ds-003', nameZh: '新加坡网络驱动器', nameEn: 'Singapore Network Drive', type: 'network_drive', typeLabelZh: '网络驱动器', typeLabelEn: 'Network Drive', path: '\\\\MAXX-SVR\\SG-Invoices', market: 'sg', marketLabelZh: '新加坡', marketLabelEn: 'Singapore', frequency: '15', frequencyLabelZh: '每15分钟', frequencyLabelEn: 'Every 15 min', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' },
  { id: 'ds-004', nameZh: 'D365供应商API', nameEn: 'D365 Supplier API', type: 'api', typeLabelZh: 'API', typeLabelEn: 'API', path: 'https://d365.maxxcoffee.com/api/supplier-invoices', market: 'sg', marketLabelZh: '新加坡', marketLabelEn: 'Singapore', frequency: '30', frequencyLabelZh: '每30分钟', frequencyLabelEn: 'Every 30 min', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' },
  { id: 'ds-005', nameZh: '柬埔寨共享邮箱', nameEn: 'Cambodia Shared Mailbox', type: 'email', typeLabelZh: '邮箱', typeLabelEn: 'Email', path: 'ap-cambodia@maxxcoffee.com', market: 'kh', marketLabelZh: '柬埔寨', marketLabelEn: 'Cambodia', frequency: '10', frequencyLabelZh: '每10分钟', frequencyLabelEn: 'Every 10 min', status: 'inactive', statusLabelZh: '禁用', statusLabelEn: 'Inactive' },
  { id: 'ds-006', nameZh: '老挝网络驱动器', nameEn: 'Laos Network Drive', type: 'network_drive', typeLabelZh: '网络驱动器', typeLabelEn: 'Network Drive', path: '\\\\MAXX-SVR\\LA-Invoices', market: 'la', marketLabelZh: '老挝', marketLabelEn: 'Laos', frequency: '30', frequencyLabelZh: '每30分钟', frequencyLabelEn: 'Every 30 min', status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' },
]

export const exceptionRoutesData: ExceptionRoute[] = [
  { id: 'er-001', exceptionTypeZh: '价格差异', exceptionTypeEn: 'Price Difference', targetQueueZh: '采购部', targetQueueEn: 'Procurement', requiresApproval: true, enabled: true },
  { id: 'er-002', exceptionTypeZh: '数量差异', exceptionTypeEn: 'Quantity Difference', targetQueueZh: '采购部', targetQueueEn: 'Procurement', requiresApproval: true, enabled: true },
  { id: 'er-003', exceptionTypeZh: 'PO无效', exceptionTypeEn: 'Invalid PO', targetQueueZh: 'AP组', targetQueueEn: 'AP Team', requiresApproval: true, enabled: true },
  { id: 'er-004', exceptionTypeZh: '税率差异', exceptionTypeEn: 'Tax Rate Difference', targetQueueZh: '税务/财务', targetQueueEn: 'Tax/Finance', requiresApproval: true, enabled: true },
  { id: 'er-005', exceptionTypeZh: '信心过低', exceptionTypeEn: 'Low Confidence', targetQueueZh: '人工纠错队列', targetQueueEn: 'Manual Correction Queue', requiresApproval: false, enabled: true },
  { id: 'er-006', exceptionTypeZh: '供应商未识别', exceptionTypeEn: 'Unrecognized Supplier', targetQueueZh: 'AP组', targetQueueEn: 'AP Team', requiresApproval: false, enabled: false },
]

export const integrationServicesData: IntegrationService[] = [
  { id: 'svc-001', serviceNameZh: 'D365 Finance API', serviceNameEn: 'D365 Finance API', status: 'normal', statusLabelZh: '正常', statusLabelEn: 'Normal', successRate: 99.2, avgResponseTime: 245, failCount: 3, lastCheckedAt: '2026-04-26 14:30' },
  { id: 'svc-002', serviceNameZh: 'D365 供应商同步', serviceNameEn: 'D365 Supplier Sync', status: 'degraded', statusLabelZh: '降级', statusLabelEn: 'Degraded', successRate: 87.5, avgResponseTime: 1820, failCount: 12, lastCheckedAt: '2026-04-26 14:30' },
  { id: 'svc-003', serviceNameZh: 'OCR识别服务', serviceNameEn: 'OCR Service', status: 'normal', statusLabelZh: '正常', statusLabelEn: 'Normal', successRate: 98.8, avgResponseTime: 1200, failCount: 5, lastCheckedAt: '2026-04-26 14:30' },
  { id: 'svc-004', serviceNameZh: '邮件抓取服务', serviceNameEn: 'Email Fetch Service', status: 'normal', statusLabelZh: '正常', statusLabelEn: 'Normal', successRate: 99.9, avgResponseTime: 180, failCount: 0, lastCheckedAt: '2026-04-26 14:30' },
  { id: 'svc-005', serviceNameZh: 'LDAP认证服务', serviceNameEn: 'LDAP Auth Service', status: 'error', statusLabelZh: '异常', statusLabelEn: 'Error', successRate: 45.0, avgResponseTime: 5200, failCount: 28, lastCheckedAt: '2026-04-26 14:30' },
]

export const failedQueueData: FailedQueueItem[] = [
  { id: 'fq-001', invoiceNo: 'INV-2026-0426-001', failedAt: '2026-04-26 13:45', errorCode: 'D365-ERR-4001', errorMessageZh: '供应商编码不存在于D365', errorMessageEn: 'Vendor account does not exist in D365', retryCount: 2 },
  { id: 'fq-002', invoiceNo: 'INV-2026-0426-003', failedAt: '2026-04-26 12:30', errorCode: 'D365-ERR-5002', errorMessageZh: '过账金额超出预算限制', errorMessageEn: 'Posting amount exceeds budget limit', retryCount: 1 },
  { id: 'fq-003', invoiceNo: 'INV-2026-0425-012', failedAt: '2026-04-26 11:15', errorCode: 'D365-ERR-3001', errorMessageZh: '税组配置无效', errorMessageEn: 'Invalid tax group configuration', retryCount: 3 },
  { id: 'fq-004', invoiceNo: 'INV-2026-0425-008', failedAt: '2026-04-26 10:00', errorCode: 'LDAP-ERR-1001', errorMessageZh: 'LDAP认证超时', errorMessageEn: 'LDAP authentication timeout', retryCount: 1 },
  { id: 'fq-005', invoiceNo: 'INV-2026-0424-019', failedAt: '2026-04-26 09:20', errorCode: 'D365-ERR-4003', errorMessageZh: '主账户维度值缺失', errorMessageEn: 'Main account dimension value missing', retryCount: 2 },
]

export const slaRulesData: SlaRule[] = [
  { id: 'sla-001', exceptionTypeZh: '价格差异', exceptionTypeEn: 'Price Difference', targetHours: 24, warningHours: 4, reminderMethod: 'both', reminderMethodLabelZh: '站内+邮件', reminderMethodLabelEn: 'Notification+Email', escalationEnabled: true, escalationTargetZh: '财务主管', escalationTargetEn: 'Finance Manager', enabled: true },
  { id: 'sla-002', exceptionTypeZh: '数量差异', exceptionTypeEn: 'Quantity Difference', targetHours: 24, warningHours: 4, reminderMethod: 'notification', reminderMethodLabelZh: '站内通知', reminderMethodLabelEn: 'Notification', escalationEnabled: true, escalationTargetZh: '财务主管', escalationTargetEn: 'Finance Manager', enabled: true },
  { id: 'sla-003', exceptionTypeZh: 'PO无效', exceptionTypeEn: 'Invalid PO', targetHours: 8, warningHours: 2, reminderMethod: 'both', reminderMethodLabelZh: '站内+邮件', reminderMethodLabelEn: 'Notification+Email', escalationEnabled: true, escalationTargetZh: '采购主管', escalationTargetEn: 'Procurement Manager', enabled: true },
  { id: 'sla-004', exceptionTypeZh: '税率差异', exceptionTypeEn: 'Tax Rate Difference', targetHours: 48, warningHours: 8, reminderMethod: 'email', reminderMethodLabelZh: '邮件', reminderMethodLabelEn: 'Email', escalationEnabled: false, escalationTargetZh: '', escalationTargetEn: '', enabled: true },
  { id: 'sla-005', exceptionTypeZh: '信心过低', exceptionTypeEn: 'Low Confidence', targetHours: 12, warningHours: 3, reminderMethod: 'notification', reminderMethodLabelZh: '站内通知', reminderMethodLabelEn: 'Notification', escalationEnabled: false, escalationTargetZh: '', escalationTargetEn: '', enabled: true },
  { id: 'sla-006', exceptionTypeZh: '供应商未识别', exceptionTypeEn: 'Unrecognized Supplier', targetHours: 16, warningHours: 4, reminderMethod: 'both', reminderMethodLabelZh: '站内+邮件', reminderMethodLabelEn: 'Notification+Email', escalationEnabled: true, escalationTargetZh: 'AP主管', escalationTargetEn: 'AP Manager', enabled: false },
]

export const slaRecordsData: SlaRecord[] = [
  { id: 'sr-001', invoiceNo: 'INV-2026-0426-001', exceptionTypeZh: '价格差异', exceptionTypeEn: 'Price Diff', assignedToZh: '陈辉', assignedToEn: 'Chen Hui', receivedAt: '2026-04-26 09:00', deadlineAt: '2026-04-27 09:00', completedAt: null, status: 'within', statusLabelZh: '处理中', statusLabelEn: 'In Progress' },
  { id: 'sr-002', invoiceNo: 'INV-2026-0426-003', exceptionTypeZh: 'PO无效', exceptionTypeEn: 'Invalid PO', assignedToZh: '张明', assignedToEn: 'Zhang Ming', receivedAt: '2026-04-26 06:00', deadlineAt: '2026-04-26 14:00', completedAt: null, status: 'warning', statusLabelZh: '即将超时', statusLabelEn: 'Warning' },
  { id: 'sr-003', invoiceNo: 'INV-2026-0425-012', exceptionTypeZh: '税率差异', exceptionTypeEn: 'Tax Diff', assignedToZh: '李文', assignedToEn: 'Li Wen', receivedAt: '2026-04-25 10:00', deadlineAt: '2026-04-27 10:00', completedAt: null, status: 'within', statusLabelZh: '处理中', statusLabelEn: 'In Progress' },
  { id: 'sr-004', invoiceNo: 'INV-2026-0424-015', exceptionTypeZh: '数量差异', exceptionTypeEn: 'Qty Diff', assignedToZh: '阮文', assignedToEn: 'Nguyen Van', receivedAt: '2026-04-24 14:00', deadlineAt: '2026-04-25 14:00', completedAt: null, status: 'overdue', statusLabelZh: '已超时', statusLabelEn: 'Overdue' },
  { id: 'sr-005', invoiceNo: 'INV-2026-0423-020', exceptionTypeZh: '信心过低', exceptionTypeEn: 'Low Confidence', assignedToZh: '张明', assignedToEn: 'Zhang Ming', receivedAt: '2026-04-23 15:00', deadlineAt: '2026-04-24 03:00', completedAt: '2026-04-23 22:30', status: 'completed', statusLabelZh: '已完成', statusLabelEn: 'Completed' },
  { id: 'sr-006', invoiceNo: 'INV-2026-0422-025', exceptionTypeZh: '价格差异', exceptionTypeEn: 'Price Diff', assignedToZh: '陈辉', assignedToEn: 'Chen Hui', receivedAt: '2026-04-22 09:00', deadlineAt: '2026-04-23 09:00', completedAt: '2026-04-22 18:00', status: 'completed', statusLabelZh: '已完成', statusLabelEn: 'Completed' },
]
