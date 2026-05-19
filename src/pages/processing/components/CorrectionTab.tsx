import { useState, useEffect, useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { CorrectionInvoice } from '@/types'
import { api } from '@/services/api'
import { RotateCcw, FileText, ZoomIn, ZoomOut, RotateCw, ArrowLeft, RefreshCw, AlertTriangle, Check, Pencil } from 'lucide-react'

function formatAmount(amount: number, currency: string): string {
  if (currency === 'VND' || currency === 'KHR' || currency === 'LAK') {
    return new Intl.NumberFormat('en-US').format(amount)
  }
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
}

function ConfidenceBadge({ value }: { value: number }) {
  return (
    <span className={cn(
      'text-xs font-medium',
      value >= 80 ? 'text-green-600' : value >= 60 ? 'text-amber-600' : 'text-red-600'
    )}>
      {value}%
    </span>
  )
}

interface CorrectionDetailViewProps {
  invoice: CorrectionInvoice
  onBack: () => void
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
  options?: string[]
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
                {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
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

function EditableLineItemCell({ value, confidence, onChange, type = 'text' }: {
  value: string | number
  confidence: number
  onChange: (val: string) => void
  type?: string
}) {
  const [editing, setEditing] = useState(false)
  const [editVal, setEditVal] = useState(String(value))
  const isLow = confidence < 60
  const isMedium = confidence >= 60 && confidence < 80

  const handleSave = () => {
    onChange(editVal)
    setEditing(false)
  }

  return (
    <td className={cn(
      'px-1.5 py-1.5 text-center relative',
      isLow ? 'bg-red-50' : isMedium ? 'bg-amber-50' : ''
    )}>
      {editing ? (
        <div className="flex items-center gap-0.5 justify-center">
          <input
            type={type}
            value={editVal}
            onChange={e => setEditVal(e.target.value)}
            className="w-16 h-6 px-1 text-xs border border-primary rounded text-center focus:outline-none"
          />
          <button onClick={handleSave} className="w-4 h-4 flex items-center justify-center rounded bg-primary text-white"><Check className="w-2.5 h-2.5" /></button>
        </div>
      ) : (
        <button
          onClick={() => { setEditVal(String(value)); setEditing(true) }}
          className={cn(
            'text-xs w-full hover:bg-white/50 rounded px-1 py-0.5 transition-colors',
            isLow ? 'text-red-700 font-medium' : isMedium ? 'text-amber-700' : 'text-text-primary'
          )}
        >
          {value}
        </button>
      )}
      <div className="absolute bottom-0 left-1 right-1">
        <div className="h-0.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={cn('h-full rounded-full', confidence >= 80 ? 'bg-green-500' : confidence >= 60 ? 'bg-amber-500' : 'bg-red-500')}
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>
    </td>
  )
}

function CorrectionDetailView({ invoice, onBack }: CorrectionDetailViewProps) {
  const [zoom, setZoom] = useState(100)
  const [rotation, setRotation] = useState(0)
  const [editedFields, setEditedFields] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState({
    invoiceNo: invoice.invoiceNo,
    invoiceDate: invoice.invoiceDate,
    supplierName: invoice.supplierName,
    supplierTaxId: invoice.supplierTaxId,
    amount: invoice.amount.toString(),
    taxAmount: invoice.taxAmount.toString(),
    currency: invoice.currency,
  })
  const [lineItems, setLineItems] = useState(invoice.lineItems)

  const handleFieldChange = (field: string, value: string) => {
    const original = String((invoice as unknown as Record<string, unknown>)[field] ?? '')
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (value !== original) {
      setEditedFields((prev) => ({ ...prev, [field]: original }))
    } else {
      setEditedFields((prev) => { const next = { ...prev }; delete next[field]; return next })
    }
  }

  const handleLineItemChange = (itemId: string, field: string, value: string) => {
    setLineItems(prev => prev.map(item => {
      if (item.id !== itemId) return item
      const numFields = ['quantity', 'unitPrice', 'amount', 'taxRate']
      return { ...item, [field]: numFields.includes(field) ? Number(value) : value }
    }))
  }

  const fieldConfMap = useMemo(() => {
    const map: Record<string, number> = {}
    invoice.fieldConfidences.forEach(fc => { map[fc.fieldZh] = fc.confidence })
    return map
  }, [invoice.fieldConfidences])

  const editableFields = [
    { key: 'invoiceNo', labelZh: '发票号', type: 'text' },
    { key: 'invoiceDate', labelZh: '发票日期', type: 'date' },
    { key: 'supplierName', labelZh: '供应商名称', type: 'text' },
    { key: 'supplierTaxId', labelZh: '供应商税号', type: 'text' },
    { key: 'amount', labelZh: '发票总金额', type: 'number' },
    { key: 'taxAmount', labelZh: '税额', type: 'number' },
    { key: 'currency', labelZh: '币种', type: 'select', options: ['SGD', 'THB', 'VND', 'KHR', 'LAK', 'HKD', 'CNY'] },
  ]

  const lowFieldCount = invoice.fieldConfidences.filter(fc => fc.confidence < 70).length
  const lowLineItemCount = lineItems.reduce((acc, item) => acc + item.fieldConfidences.filter(fc => fc.confidence < 60).length, 0)
  const editedCount = Object.keys(editedFields).length

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-5 py-3 border-b border-border-light flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-primary transition-colors">
            <ArrowLeft size={16} />
            返回列表
          </button>
          {(lowFieldCount > 0 || lowLineItemCount > 0) && (
            <span className="text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
              ⚠ {lowFieldCount + lowLineItemCount}个低置信度字段需关注
            </span>
          )}
          {editedCount > 0 && (
            <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">
              ✏️ {editedCount}个字段已修正
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-text-muted">
            总体置信度
          </span>
          <ConfidenceBadge value={invoice.confidence} />
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-[38%] border-r border-border-light p-4 flex flex-col">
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
            <span className="text-[10px] text-text-muted">总体置信度</span>
          </div>

          <div className="space-y-1.5 overflow-y-auto flex-1">
            <div className="bg-blue-50/50 rounded-lg px-3 py-1.5 border border-blue-100 mb-2">
              <span className="text-[10px] text-blue-600 font-medium">基本信息</span>
            </div>
            {editableFields.map((field) => (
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

            <div className="mt-3 pt-3 border-t border-border-light">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-text-primary">行项目</span>
                <span className="text-[10px] text-text-muted">点击单元格编辑</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border-light">
                      <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">品名</th>
                      <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">数量</th>
                      <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">单价</th>
                      <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">金额</th>
                      <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">税率</th>
                      <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">信心</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lineItems.map((item) => {
                      const itemConfMap: Record<string, number> = {}
                      item.fieldConfidences.forEach(fc => { itemConfMap[fc.fieldZh] = fc.confidence })
                      return (
                        <tr key={item.id} className="border-b border-border-light">
                          <EditableLineItemCell
                            value={item.name}
                            confidence={itemConfMap['品名'] || 50}
                            onChange={val => handleLineItemChange(item.id, 'name', val)}
                          />
                          <EditableLineItemCell
                            value={item.quantity}
                            confidence={itemConfMap['数量'] || 50}
                            onChange={val => handleLineItemChange(item.id, 'quantity', val)}
                            type="number"
                          />
                          <EditableLineItemCell
                            value={formatAmount(item.unitPrice, invoice.currency)}
                            confidence={itemConfMap['单价'] || 50}
                            onChange={val => handleLineItemChange(item.id, 'unitPrice', val.replace(/,/g, ''))}
                            type="number"
                          />
                          <EditableLineItemCell
                            value={formatAmount(item.amount, invoice.currency)}
                            confidence={itemConfMap['金额'] || 50}
                            onChange={val => handleLineItemChange(item.id, 'amount', val.replace(/,/g, ''))}
                            type="number"
                          />
                          <EditableLineItemCell
                            value={`${item.taxRate}%`}
                            confidence={itemConfMap['税率'] || 50}
                            onChange={val => handleLineItemChange(item.id, 'taxRate', val.replace('%', ''))}
                            type="number"
                          />
                          <td className="px-1.5 py-1.5 text-center">
                            <ConfidenceBadge value={item.confidence} />
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-border-light flex items-center gap-3 flex-shrink-0">
            <button className="flex items-center gap-1.5 px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-primary-light transition-colors">
              <Check size={14} />
              确认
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

export function CorrectionTab() {
  const [searchNo, setSearchNo] = useState('')
  const [searchSupplier, setSearchSupplier] = useState('')
  const [activeInvoice, setActiveInvoice] = useState<CorrectionInvoice | null>(null)
  const [correctionInvoicesData, setCorrectionInvoicesData] = useState<CorrectionInvoice[]>([])

  useEffect(() => { api.processing.getCorrection().then(setCorrectionInvoicesData) }, [])

  const filteredData = useMemo(() => {
    let data = correctionInvoicesData
    if (searchNo.trim()) {
      data = data.filter((inv) => inv.invoiceNo.toLowerCase().includes(searchNo.trim().toLowerCase()))
    }
    if (searchSupplier.trim()) {
      const kw = searchSupplier.trim().toLowerCase()
      data = data.filter((inv) => inv.supplierName.toLowerCase().includes(kw) || inv.supplierNameEn.toLowerCase().includes(kw))
    }
    return data
  }, [correctionInvoicesData, searchNo, searchSupplier])

  if (activeInvoice) {
    return (
      <div className="p-6 h-full flex flex-col">
        <CorrectionDetailView invoice={activeInvoice} onBack={() => setActiveInvoice(null)} />
      </div>
    )
  }

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="bg-white rounded-xl shadow-sm border border-border-light flex-1 flex flex-col overflow-hidden">
        <div className="flex flex-wrap items-end gap-3 px-5 py-3 border-b border-border-light">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">发票号</label>
            <input
              value={searchNo}
              onChange={e => setSearchNo(e.target.value)}
              placeholder="模糊搜索"
              className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-36"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">供应商</label>
            <input
              value={searchSupplier}
              onChange={e => setSearchSupplier(e.target.value)}
              placeholder="模糊搜索"
              className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-36"
            />
          </div>
          <button onClick={() => { setSearchNo(''); setSearchSupplier('') }} className="h-9 px-4 flex items-center gap-1.5 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50">
            <RotateCcw size={14} />
            重置
          </button>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light bg-gray-50/50">
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">发票号</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">供应商</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">金额</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">信心分数</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">状态</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((inv) => (
                <tr
                  key={inv.id}
                  className="border-b border-border-light hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => setActiveInvoice(inv)}
                >
                  <td className="px-5 py-3 text-sm text-primary font-medium text-center">{inv.invoiceNo}</td>
                  <td className="px-5 py-3 text-sm text-text-primary text-center">{inv.supplierName}</td>
                  <td className="px-5 py-3 text-sm text-text-primary text-center">{formatAmount(inv.amount, inv.currency)} {inv.currency}</td>
                  <td className="px-5 py-3 text-center"><ConfidenceBadge value={inv.confidence} /></td>
                  <td className="px-5 py-3 text-center">
                    <span className={cn(
                      'inline-flex px-2 py-0.5 rounded-full text-xs font-medium',
                      inv.confidence >= 80 ? 'bg-green-50 text-green-600' : inv.confidence >= 60 ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                    )}>
                      {inv.confidence >= 80 ? '高置信度' : inv.confidence >= 60 ? '中置信度' : '低置信度'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
