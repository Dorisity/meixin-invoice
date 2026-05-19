export interface KpiCardData {
  id: string
  labelZh: string
  labelEn: string
  count: number
  icon: string
  trend?: number
  color: 'primary' | 'warning' | 'danger' | 'success' | 'info'
}

export interface TodayStatsData {
  processedCount: number
  stpRate: number
  avgProcessingTime: string
}

export type InvoiceStatus =
  | 'pending_classify'
  | 'pending_correction'
  | 'pending_match'
  | 'pending_approval'
  | 'pending_posting'
  | 'posted'
  | 'rejected'
  | 'paid'
  | 'exception'
  | 'completed'

export interface RecentInvoice {
  id: string
  invoiceNo: string
  supplierName: string
  supplierNameEn: string
  amount: number
  currency: string
  status: InvoiceStatus
  statusLabelZh: string
  statusLabelEn: string
  submittedAt: string
}

export type InboxTabId = 'all' | 'in_progress' | 'completed' | 'rejected' | 'exception' | 'paid'

export interface InboxTab {
  id: InboxTabId
  labelZh: string
  labelEn: string
  count: number
}

export interface InboxInvoice {
  id: string
  invoiceNo: string
  supplierName: string
  supplierNameEn: string
  amount: number
  currency: string
  status: InvoiceStatus
  statusLabelZh: string
  statusLabelEn: string
  submittedAt: string
  invoiceDate: string
  taxAmount: number
  supplierTaxId: string
  poNo: string
  market: string
  marketLabelZh: string
  marketLabelEn: string
}

export type ClassifyType = 'po' | 'non_po' | 'soa'

export interface ClassifyFieldConfidence {
  fieldZh: string
  fieldEn: string
  value: string
  confidence: number
}

export interface ClassifyInvoice {
  id: string
  invoiceNo: string
  supplierName: string
  supplierNameEn: string
  amount: number
  currency: string
  aiGuess: ClassifyType
  aiGuessLabelZh: string
  aiGuessLabelEn: string
  confidence: number
  invoiceDate: string
  taxAmount: number
  supplierTaxId: string
  market: string
  marketLabelZh: string
  marketLabelEn: string
  suspectReasonZh: string
  suspectReasonEn: string
  fieldConfidences: ClassifyFieldConfidence[]
}

export interface CorrectionFieldConfidence {
  fieldZh: string
  fieldEn: string
  confidence: number
}

export interface CorrectionInvoice {
  id: string
  invoiceNo: string
  supplierName: string
  supplierNameEn: string
  amount: number
  currency: string
  confidence: number
  correctionStatus: 'pending' | 'corrected'
  correctionStatusLabelZh: string
  correctionStatusLabelEn: string
  invoiceDate: string
  taxAmount: number
  supplierTaxId: string
  market: string
  marketLabelZh: string
  marketLabelEn: string
  lineItems: CorrectionLineItem[]
  fieldConfidences: CorrectionFieldConfidence[]
}

export interface CorrectionLineItem {
  id: string
  name: string
  nameEn: string
  quantity: number
  unitPrice: number
  amount: number
  taxRate: number
  confidence: number
  fieldConfidences: CorrectionFieldConfidence[]
}

export type DifferenceType = 'price' | 'quantity' | 'tax' | 'po_missing' | 'partial_delivery'

export interface MatchInvoice {
  id: string
  invoiceNo: string
  supplierName: string
  supplierNameEn: string
  poNo: string
  grnNo: string
  matchScene: string
  matchSceneLabelZh: string
  matchSceneLabelEn: string
  differenceTypes: DifferenceType[]
  differenceTypesLabelZh: string
  differenceTypesLabelEn: string
  differenceSummary: string
  matchStatus: 'pending_review' | 'reviewed'
  matchStatusLabelZh: string
  matchStatusLabelEn: string
  amount: number
  currency: string
}

export interface ApprovalInvoice {
  id: string
  invoiceNo: string
  supplierName: string
  supplierNameEn: string
  exceptionType: string
  exceptionTypeLabelZh: string
  exceptionTypeLabelEn: string
  applicant: string
  applicantEn: string
  appliedAt: string
  amount: number
  currency: string
  reason: string
}

export type PostingErrorType = 'api_timeout' | 'data_validation' | 'network_error'

export interface PostingInvoice {
  id: string
  invoiceNo: string
  supplierName: string
  supplierNameEn: string
  amount: number
  currency: string
  failedAt: string
  errorType: PostingErrorType
  errorTypeLabelZh: string
  errorTypeLabelEn: string
  errorDetail: string
  retryCount: number
  d365Response: string
}

export interface NonPoFieldConfidence {
  fieldZh: string
  fieldEn: string
  confidence: number
}

export interface NonPoInvoice {
  id: string
  invoiceNo: string
  supplierName: string
  supplierNameEn: string
  amount: number
  currency: string
  suggestedStore: string
  suggestedStoreEn: string
  suggestedAccount: string
  suggestedAccountEn: string
  confidence: number
  invoiceDate: string
  market: string
  marketLabelZh: string
  marketLabelEn: string
  fieldConfidences: NonPoFieldConfidence[]
}

export type SoaDiffType = 'missing_invoice' | 'amount_mismatch' | 'paid_not_marked'

export interface SoaSummary {
  id: string
  supplierName: string
  supplierNameEn: string
  period: string
  systemTotal: number
  soaTotal: number
  difference: number
  currency: string
  status: 'matched' | 'has_diff' | 'pending'
  statusLabelZh: string
  statusLabelEn: string
}

export interface SoaDiffDetail {
  id: string
  soaSummaryId: string
  invoiceNo: string
  soaAmount: number
  platformAmount: number
  diffAmount: number
  currency: string
  diffType: SoaDiffType
  diffTypeLabelZh: string
  diffTypeLabelEn: string
  linkedInvoiceId: string | null
  linkedInvoiceStatus: 'posted' | 'paid' | 'pending_approval' | 'pending_posting' | 'rejected' | 'not_found' | null
  linkedInvoiceStatusLabelZh: string | null
  linkedInvoiceStatusLabelEn: string | null
  invoiceDate: string
  soaDate: string
  isUnpaid: boolean
}

export interface SidebarMenuItem {
  id: string
  labelZh: string
  labelEn: string
  icon: string
  path: string
  descZh?: string
  descEn?: string
  children?: SidebarMenuItem[]
}

export interface ArchiveInvoice {
  id: string
  invoiceNo: string
  supplierName: string
  supplierNameEn: string
  amount: number
  currency: string
  status: InvoiceStatus
  statusLabelZh: string
  statusLabelEn: string
  invoiceDate: string
  postedDate: string
  paidDate: string
  market: string
  marketLabelZh: string
  marketLabelEn: string
}

export interface AuditLog {
  id: string
  timestamp: string
  userZh: string
  userEn: string
  actionType: string
  actionTypeLabelZh: string
  actionTypeLabelEn: string
  objectType: string
  objectTypeLabelZh: string
  objectTypeLabelEn: string
  objectId: string
  detail: string
  detailEn: string
  ipAddress: string
}

export interface Supplier {
  id: string
  code: string
  nameZh: string
  nameEn: string
  taxId: string
  alias: string
  templateId: string | null
  templateNameZh: string | null
  templateNameEn: string | null
  status: 'active' | 'inactive'
  statusLabelZh: string
  statusLabelEn: string
  lastSyncAt: string
  market: string
  marketLabelZh: string
  marketLabelEn: string
}

export interface InvoiceTemplate {
  id: string
  nameZh: string
  nameEn: string
  supplierId: string | null
  supplierNameZh: string | null
  supplierNameEn: string | null
  fieldMappings: TemplateFieldMapping[]
  version: string
  updatedAt: string
}

export interface TemplateFieldMapping {
  invoiceFieldZh: string
  invoiceFieldEn: string
  systemFieldZh: string
  systemFieldEn: string
}

export interface MatchRuleConfig {
  market: string
  marketLabelZh: string
  marketLabelEn: string
  matchFields: { field: string; labelZh: string; labelEn: string; enabled: boolean }[]
  priceTolerance: number
  quantityTolerance: number
  amountTolerance: number
  autoMatchThreshold: number
}

export interface SystemUser {
  id: string
  username: string
  nameZh: string
  nameEn: string
  departmentZh: string
  departmentEn: string
  email: string
  roles: { id: string; labelZh: string; labelEn: string }[]
  dataPermissionZh: string
  dataPermissionEn: string
  status: 'active' | 'inactive'
  statusLabelZh: string
  statusLabelEn: string
}

export interface MarketRule {
  id: string
  market: string
  marketLabelZh: string
  marketLabelEn: string
  currency: string
  currencyLabelZh: string
  currencyLabelEn: string
  taxRate: number
  taxLabelZh: string
  taxLabelEn: string
  dateFormat: string
  specialRequirementZh: string
  specialRequirementEn: string
  requiredFields: { field: string; labelZh: string; labelEn: string; required: boolean }[]
}

export interface RiskControlConfig {
  autoPostThreshold: number
  highRiskApprovalThreshold: number
  creditNoteThreshold: number
  confidenceThreshold: number
  sampleAuditRate: number
}

export interface DataSource {
  id: string
  nameZh: string
  nameEn: string
  type: 'email' | 'sharepoint' | 'network_drive' | 'api'
  typeLabelZh: string
  typeLabelEn: string
  path: string
  market: string
  marketLabelZh: string
  marketLabelEn: string
  frequency: string
  frequencyLabelZh: string
  frequencyLabelEn: string
  status: 'active' | 'inactive'
  statusLabelZh: string
  statusLabelEn: string
}

export interface ExceptionRoute {
  id: string
  exceptionTypeZh: string
  exceptionTypeEn: string
  targetQueueZh: string
  targetQueueEn: string
  requiresApproval: boolean
  enabled: boolean
}

export interface IntegrationService {
  id: string
  serviceNameZh: string
  serviceNameEn: string
  status: 'normal' | 'degraded' | 'error'
  statusLabelZh: string
  statusLabelEn: string
  successRate: number
  avgResponseTime: number
  failCount: number
  lastCheckedAt: string
}

export interface FailedQueueItem {
  id: string
  invoiceNo: string
  failedAt: string
  errorCode: string
  errorMessageZh: string
  errorMessageEn: string
  retryCount: number
}

export interface ReviewRecord {
  id: string
  invoiceNo: string
  fieldNameZh: string
  fieldNameEn: string
  ocrOriginal: string
  manualCorrection: string
  correctedByZh: string
  correctedByEn: string
  correctedAt: string
  status: 'pending' | 'learned' | 'ignored'
  statusLabelZh: string
  statusLabelEn: string
  supplierNameZh: string
  supplierNameEn: string
}

export interface KnowledgeVersion {
  id: string
  version: string
  releasedAt: string
  sampleCount: number
  accuracy: number
  releasedByZh: string
  releasedByEn: string
  status: 'current' | 'history'
  statusLabelZh: string
  statusLabelEn: string
  sampleBreakdown: { sourceZh: string; sourceEn: string; count: number }[]
  accuracyDetails: { fieldZh: string; fieldEn: string; rate: number }[]
}

export interface TrainingJob {
  id: string
  datasetZh: string
  datasetEn: string
  status: 'idle' | 'training' | 'completed' | 'failed'
  statusLabelZh: string
  statusLabelEn: string
  progress: number
  oldAccuracy: number
  newAccuracy: number | null
  startedAt: string | null
  completedAt: string | null
  sampleCount: number
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  contentZh: string
  contentEn: string
  timestamp: string
  configPreview?: string
}

export interface SlaRule {
  id: string
  exceptionTypeZh: string
  exceptionTypeEn: string
  targetHours: number
  warningHours: number
  reminderMethod: 'email' | 'notification' | 'both'
  reminderMethodLabelZh: string
  reminderMethodLabelEn: string
  escalationEnabled: boolean
  escalationTargetZh: string
  escalationTargetEn: string
  enabled: boolean
}

export interface SlaRecord {
  id: string
  invoiceNo: string
  exceptionTypeZh: string
  exceptionTypeEn: string
  assignedToZh: string
  assignedToEn: string
  receivedAt: string
  deadlineAt: string
  completedAt: string | null
  status: 'within' | 'warning' | 'overdue' | 'completed'
  statusLabelZh: string
  statusLabelEn: string
}

export interface RuleBlock {
  id: string
  type: 'condition' | 'operator'
  fieldZh?: string
  fieldEn?: string
  operator?: string
  operatorLabelZh?: string
  operatorLabelEn?: string
  value?: string | number
  logicOp?: 'AND' | 'OR'
}
