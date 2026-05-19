import { useState, useEffect, useMemo } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { NonPoInvoice } from '@/types'
import { ZoomIn, ZoomOut, RotateCw, FileText, Check, Pencil, AlertTriangle, CheckCircle, ArrowLeft, Search, RefreshCw } from 'lucide-react'

function formatAmount(amount: number, currency: string): string {
  if (currency === 'VND' || currency === 'KHR' || currency === 'LAK') {
    return new Intl.NumberFormat('en-US').format(amount)
  }
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
}

function ConfidenceBar({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={cn(
            'h-full rounded-full',
            value >= 80 ? 'bg-green-500' : value >= 60 ? 'bg-amber-500' : 'bg-red-500'
          )}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className={cn(
        'text-xs font-medium min-w-[36px] text-right',
        value >= 80 ? 'text-green-600' : value >= 60 ? 'text-amber-600' : 'text-red-600'
      )}>
        {value}%
      </span>
    </div>
  )
}

function FieldConfidenceBar({ confidence }: { confidence: number }) {
  return (
    <div className="flex items-center gap-1.5 w-20 flex-shrink-0">
      <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={cn(
            'h-full rounded-full',
            confidence >= 80 ? 'bg-green-500' : confidence >= 60 ? 'bg-amber-500' : 'bg-red-500'
          )}
          style={{ width: `${confidence}%` }}
        />
      </div>
      <span className={cn(
        'text-[10px] font-medium min-w-[26px] text-right',
        confidence >= 80 ? 'text-green-600' : confidence >= 60 ? 'text-amber-600' : 'text-red-600'
      )}>
        {confidence}%
      </span>
    </div>
  )
}

function EditableField({ labelZh, value, confidence, onChange, type = 'text', options }: {
  labelZh: string
  value: string
  confidence: number
  onChange: (val: string) => void
  type?: string
  options?: { value: string; labelZh: string; labelEn: string }[]
}) {
  const [editing, setEditing] = useState(false)
  const [editVal, setEditVal] = useState(value)
  const isLow = confidence < 60
  const isMedium = confidence >= 60 && confidence < 80

  const handleSave = () => {
    onChange(editVal)
    setEditing(false)
  }

  const handleCancel = () => {
    setEditVal(value)
    setEditing(false)
  }

  return (
    <div className={cn(
      'flex items-center gap-2 px-3 py-2 rounded-lg transition-colors',
      isLow ? 'bg-red-50 border border-red-200' : isMedium ? 'bg-amber-50 border border-amber-200' : 'bg-gray-50 border border-transparent'
    )}>
      <div className="w-28 flex-shrink-0 flex items-center gap-1">
        <span className="text-xs text-text-muted">{labelZh}</span>
        {isLow && <AlertTriangle className="w-3 h-3 text-red-500 flex-shrink-0" />}
      </div>
      <div className="flex-1 min-w-0">
        {editing ? (
          <div className="flex items-center gap-1">
            {type === 'select' && options ? (
              <select
                value={editVal}
                onChange={e => setEditVal(e.target.value)}
                className="flex-1 h-7 px-2 text-sm border border-primary rounded bg-white focus:outline-none"
              >
                {options.map(opt => <option key={opt.value} value={opt.labelZh}>{opt.labelZh}</option>)}
              </select>
            ) : (
              <input
                type={type}
                value={editVal}
                onChange={e => setEditVal(e.target.value)}
                className="flex-1 h-7 px-2 text-sm border border-primary rounded bg-white focus:outline-none"
              />
            )}
            <button onClick={handleSave} className="w-5 h-5 flex items-center justify-center rounded bg-primary text-white hover:bg-primary-dark"><Check className="w-3 h-3" /></button>
            <button onClick={handleCancel} className="w-5 h-5 flex items-center justify-center rounded bg-gray-200 text-text-muted hover:bg-gray-300">✕</button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <span className={cn('text-sm', editVal !== value ? 'text-primary font-medium' : 'text-text-primary')}>
              {value}
            </span>
            {editVal !== value && <span className="text-[9px] text-primary bg-primary/10 px-1 py-0.5 rounded">已修正</span>}
            <button onClick={() => { setEditVal(value); setEditing(true) }} className="w-4 h-4 flex items-center justify-center rounded text-text-muted hover:text-primary hover:bg-red-50 ml-auto">
              <Pencil className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
      <FieldConfidenceBar confidence={confidence} />
    </div>
  )
}

const storeOptions = [
  { value: 'hcm-1', labelZh: '胡志明市1号店', labelEn: 'HCM Store #1' },
  { value: 'hcm-2', labelZh: '胡志明市2号店', labelEn: 'HCM Store #2' },
  { value: 'bangkok-fs', labelZh: '曼谷旗舰店', labelEn: 'Bangkok Flagship' },
  { value: 'sg-hq', labelZh: '新加坡总部', labelEn: 'SG HQ Office' },
  { value: 'pp-2', labelZh: '金边2号店', labelEn: 'Phnom Penh Store #2' },
  { value: 'vte-dc', labelZh: '万象配送中心', labelEn: 'Vientiane DC' },
]

const accountOptions = [
  { value: 'cleaning', labelZh: '管理费用-清洁费', labelEn: 'Admin Expense-Cleaning' },
  { value: 'repair', labelZh: '管理费用-维修费', labelEn: 'Admin Expense-Repair' },
  { value: 'it-service', labelZh: '管理费用-IT服务费', labelEn: 'Admin Expense-IT Service' },
  { value: 'utilities', labelZh: '管理费用-水电费', labelEn: 'Admin Expense-Utilities' },
  { value: 'logistics', labelZh: '营业费用-物流费', labelEn: 'Operating Expense-Logistics' },
  { value: 'rental', labelZh: '管理费用-租赁费', labelEn: 'Admin Expense-Rental' },
]

const currencyOptions = ['SGD', 'THB', 'VND', 'KHR', 'LAK', 'HKD', 'CNY']

interface NonPoDetailViewProps {
  invoice: NonPoInvoice
  onBack: () => void
}

function NonPoDetailView({ invoice, onBack }: NonPoDetailViewProps) {
  const [zoom, setZoom] = useState(100)
  const [rotation, setRotation] = useState(0)
  const [editedFields, setEditedFields] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState({
    invoiceNo: invoice.invoiceNo,
    supplierName: invoice.supplierName,
    amount: invoice.amount.toString(),
    invoiceDate: invoice.invoiceDate,
    currency: invoice.currency,
    suggestedStore: invoice.suggestedStore,
    suggestedAccount: invoice.suggestedAccount,
  })

  const fieldConfMap = useMemo(() => {
    const map: Record<string, number> = {}
    invoice.fieldConfidences.forEach(fc => { map[fc.fieldZh] = fc.confidence })
    return map
  }, [invoice.fieldConfidences])

  const handleFieldChange = (field: string, value: string) => {
    const original = String((invoice as unknown as Record<string, unknown>)[field] ?? '')
    setFormData(prev => ({ ...prev, [field]: value }))
    if (value !== original) {
      setEditedFields(prev => ({ ...prev, [field]: original }))
    } else {
      setEditedFields(prev => { const next = { ...prev }; delete next[field]; return next })
    }
  }

  const invoiceFields = [
    { key: 'invoiceNo', labelZh: '发票号', labelEn: 'Invoice No.', type: 'text' },
    { key: 'supplierName', labelZh: '供应商名称', labelEn: 'Supplier Name', type: 'text' },
    { key: 'amount', labelZh: '金额', labelEn: 'Amount', type: 'number' },
    { key: 'invoiceDate', labelZh: '发票日期', labelEn: 'Invoice Date', type: 'date' },
    { key: 'currency', labelZh: '币种', labelEn: 'Currency', type: 'select' },
  ]

  const mappingFields = [
    { key: 'suggestedStore', labelZh: '建议门店', labelEn: 'Suggested Store', type: 'select' as const, options: storeOptions },
    { key: 'suggestedAccount', labelZh: '建议科目', labelEn: 'Suggested Account', type: 'select' as const, options: accountOptions },
  ]

  const lowFieldCount = invoice.fieldConfidences.filter(fc => fc.confidence < 70).length
  const editedCount = Object.keys(editedFields).length

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-5 py-3 border-b border-border-light flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-primary transition-colors">
            <ArrowLeft size={16} />
            返回列表
          </button>
          {lowFieldCount > 0 && (
            <span className="text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
              ⚠ {lowFieldCount}个低置信度字段需关注
            </span>
          )}
          {editedCount > 0 && (
            <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">
              ✏️ {editedCount}个字段已修正
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-text-muted">总体置信度</span>
          <ConfidenceBar value={invoice.confidence} />
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-[38%] border-r border-border-light p-4 flex flex-col bg-gray-50/30">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-text-muted">原始文档</span>
            <div className="flex items-center gap-1">
              <button onClick={() => setZoom(Math.max(50, zoom - 25))} className="w-6 h-6 flex items-center justify-center rounded hover:bg-gray-100 text-text-muted">
                <ZoomOut size={12} />
              </button>
              <span className="text-[10px] text-text-muted w-8 text-center">{zoom}%</span>
              <button onClick={() => setZoom(Math.min(200, zoom + 25))} className="w-6 h-6 flex items-center justify-center rounded hover:bg-gray-100 text-text-muted">
                <ZoomIn size={12} />
              </button>
              <button onClick={() => setRotation((rotation + 90) % 360)} className="w-6 h-6 flex items-center justify-center rounded hover:bg-gray-100 text-text-muted">
                <RotateCw size={12} />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-auto flex items-start justify-center">
            <div
              className="border border-border-light rounded-lg bg-white shadow-sm"
              style={{ transform: `scale(${zoom / 100}) rotate(${rotation}deg)`, transformOrigin: 'center' }}
            >
              <div className="w-[280px] h-[380px] flex flex-col items-center justify-center text-text-muted p-6">
                <FileText size={48} className="mb-3 text-gray-300" />
                <span className="text-sm">发票影像预览区</span>
                <span className="text-xs mt-2 text-primary">{invoice.invoiceNo}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-[62%] p-4 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-text-primary">提取数据编辑</span>
            <span className="text-[10px] text-text-muted">点击字段可编辑</span>
          </div>

          <div className="space-y-1.5 overflow-y-auto flex-1">
            <div className="bg-blue-50/50 rounded-lg px-3 py-1.5 border border-blue-100 mb-2">
              <span className="text-[10px] text-blue-600 font-medium">发票信息</span>
            </div>
            {invoiceFields.map((field) => (
              <EditableField
                key={field.key}
                labelZh={field.labelZh}
                value={formData[field.key as keyof typeof formData]}
                confidence={fieldConfMap[field.labelZh] || 50}
                onChange={(val) => handleFieldChange(field.key, val)}
                type={field.type}
                options={field.type === 'select' && field.key === 'currency' ? currencyOptions.map(c => ({ value: c, labelZh: c, labelEn: c })) : undefined}
              />
            ))}

            <div className="mt-3 pt-3 border-t border-border-light">
              <div className="bg-green-50/50 rounded-lg px-3 py-1.5 border border-green-100 mb-2">
                <span className="text-[10px] text-green-600 font-medium">科目映射</span>
              </div>
              {mappingFields.map((field) => (
                <EditableField
                  key={field.key}
                  labelZh={field.labelZh}
                  value={formData[field.key as keyof typeof formData]}
                  confidence={fieldConfMap[field.labelZh] || 50}
                  onChange={(val) => handleFieldChange(field.key, val)}
                  type={field.type}
                  options={field.options}
                />
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-border-light">
              <div className="bg-purple-50/50 rounded-lg px-3 py-1.5 border border-purple-100 mb-2">
                <span className="text-[10px] text-purple-600 font-medium">市场信息</span>
              </div>
              <div className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-lg">
                <span className="text-xs text-text-muted">市场</span>
                <span className="text-sm text-text-primary font-medium">{invoice.marketLabelZh}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-border-light flex items-center gap-3 flex-shrink-0">
            <button className="flex items-center gap-1.5 px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-primary-light transition-colors">
              <CheckCircle size={14} />
              确认过账
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">
              <RefreshCw size={14} />
              重新提取
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors">
              <AlertTriangle size={14} />
              标记为异常
            </button>
            <button onClick={onBack} className="flex items-center gap-1.5 px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">
              返回
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function NonPoTab() {
  const [view, setView] = useState<'list' | 'detail'>('list')
  const [selectedInvoice, setSelectedInvoice] = useState<NonPoInvoice | null>(null)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [searchText, setSearchText] = useState('')
  const [nonPoInvoicesData, setNonPoInvoicesData] = useState<NonPoInvoice[]>([])

  useEffect(() => { api.nonpo.getList().then(setNonPoInvoicesData) }, [])

  const filteredInvoices = useMemo(() => {
    if (!searchText) return nonPoInvoicesData
    const lower = searchText.toLowerCase()
    return nonPoInvoicesData.filter(inv =>
      inv.invoiceNo.toLowerCase().includes(lower) ||
      inv.supplierName.includes(searchText) ||
      inv.supplierNameEn.toLowerCase().includes(lower)
    )
  }, [nonPoInvoicesData, searchText])

  const openDetail = (invoice: NonPoInvoice) => {
    setSelectedInvoice(invoice)
    setView('detail')
  }

  const backToList = () => {
    setView('list')
    setSelectedInvoice(null)
  }

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredInvoices.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(filteredInvoices.map(inv => inv.id)))
    }
  }

  if (view === 'detail' && selectedInvoice) {
    return (
      <div className="p-6 h-full flex flex-col">
        <NonPoDetailView invoice={selectedInvoice} onBack={backToList} />
      </div>
    )
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-3">
          {selectedIds.size > 0 && (
            <button className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark">
              <CheckCircle className="w-4 h-4" />
              批量确认 ({selectedIds.size})
            </button>
          )}
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              placeholder="搜索发票号/供应商..."
              className="w-full pl-9 pr-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <span className="text-xs text-text-muted ml-auto">
            共 {filteredInvoices.length} 条
          </span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-text-muted">
                <th className="px-4 py-3 font-medium w-10">
                  <button onClick={toggleSelectAll}>
                    {selectedIds.size === filteredInvoices.length && filteredInvoices.length > 0
                      ? <CheckCircle className="w-4 h-4 text-primary" />
                      : <div className="w-4 h-4 rounded border-2 border-gray-300" />}
                  </button>
                </th>
                <th className="text-left px-4 py-3 font-medium">发票号</th>
                <th className="text-left px-4 py-3 font-medium">供应商</th>
                <th className="text-left px-4 py-3 font-medium">金额</th>
                <th className="text-left px-4 py-3 font-medium">市场</th>
                <th className="text-left px-4 py-3 font-medium">AI建议门店</th>
                <th className="text-left px-4 py-3 font-medium">AI建议科目</th>
                <th className="text-left px-4 py-3 font-medium">置信度</th>
                <th className="text-left px-4 py-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((inv) => (
                <tr key={inv.id} className="border-t border-border-light hover:bg-gray-50">
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <button onClick={() => toggleSelect(inv.id)}>
                      {selectedIds.has(inv.id)
                        ? <CheckCircle className="w-4 h-4 text-primary" />
                        : <div className="w-4 h-4 rounded border-2 border-gray-300" />}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-primary font-medium">{inv.invoiceNo}</td>
                  <td className="px-4 py-3">{inv.supplierName}</td>
                  <td className="px-4 py-3">{formatAmount(inv.amount, inv.currency)} {inv.currency}</td>
                  <td className="px-4 py-3">{inv.marketLabelZh}</td>
                  <td className="px-4 py-3 text-xs">{inv.suggestedStore}</td>
                  <td className="px-4 py-3 text-xs">{inv.suggestedAccount}</td>
                  <td className="px-4 py-3 w-36"><ConfidenceBar value={inv.confidence} /></td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => openDetail(inv)}
                      className="px-3 py-1 text-xs text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors"
                    >
                      处理
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border-light bg-gray-50/50">
          <span className="text-xs text-text-muted">共 {filteredInvoices.length} 条</span>
        </div>
      </div>
    </div>
  )
}
