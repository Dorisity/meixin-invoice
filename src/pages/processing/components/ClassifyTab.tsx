import { useState, useEffect, useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { ClassifyInvoice, ClassifyType } from '@/types'
import { api } from '@/services/api'
import { RotateCcw, FileText, ZoomIn, ZoomOut, RotateCw, CheckCircle, AlertTriangle, HelpCircle } from 'lucide-react'

function formatAmount(amount: number, currency: string): string {
  if (currency === 'VND' || currency === 'KHR' || currency === 'LAK') {
    return new Intl.NumberFormat('en-US').format(amount)
  }
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
}

const aiGuessStyleMap: Record<string, string> = {
  po: 'bg-blue-50 text-blue-600',
  non_po: 'bg-amber-50 text-amber-600',
  soa: 'bg-purple-50 text-purple-600',
}

function ConfidenceBar({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={cn(
            'h-full rounded-full transition-all',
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

interface ClassifyDetailModalProps {
  invoice: ClassifyInvoice
  onClose: () => void
  onConfirm: (id: string, type: ClassifyType) => void
}

function ClassifyDetailModal({ invoice, onClose, onConfirm }: ClassifyDetailModalProps) {
  const [zoom, setZoom] = useState(100)
  const [rotation, setRotation] = useState(0)

  const fields = [
    { labelZh: '发票号', value: invoice.invoiceNo },
    { labelZh: '发票日期', value: invoice.invoiceDate },
    { labelZh: '供应商名称', value: invoice.supplierName },
    { labelZh: '供应商税号', value: invoice.supplierTaxId },
    { labelZh: '发票金额', value: `${formatAmount(invoice.amount, invoice.currency)} ${invoice.currency}` },
    { labelZh: '税额', value: `${formatAmount(invoice.taxAmount, invoice.currency)} ${invoice.currency}` },
    { labelZh: '市场', value: invoice.marketLabelZh },
    { labelZh: 'AI猜测', value: invoice.aiGuessLabelZh },
  ]

  const lowConfidenceFields = invoice.fieldConfidences.filter(f => f.confidence < 70)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[1100px] max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-light flex-shrink-0">
          <h2 className="text-base font-semibold text-text-primary">发票分类</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:bg-gray-100">✕</button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-[35%] border-r border-border-light p-4 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-text-muted">发票影像</span>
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

          <div className="w-[65%] p-4 flex flex-col overflow-y-auto">
            <div className={cn(
              'mb-4 p-3 rounded-lg border',
              invoice.confidence < 60 ? 'bg-red-50 border-red-200' : invoice.confidence < 80 ? 'bg-amber-50 border-amber-200' : 'bg-green-50 border-green-200'
            )}>
              <div className="flex items-start gap-2">
                {invoice.confidence < 60 ? (
                  <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                ) : invoice.confidence < 80 ? (
                  <HelpCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-text-primary">AI分类猜测原因</span>
                    <span className={cn(
                      'inline-flex px-2 py-0.5 rounded-full text-xs font-medium',
                      aiGuessStyleMap[invoice.aiGuess]
                    )}>
                      {invoice.aiGuessLabelZh}
                    </span>
                    <span className={cn(
                      'text-xs font-medium',
                      invoice.confidence >= 80 ? 'text-green-600' : invoice.confidence >= 60 ? 'text-amber-600' : 'text-red-600'
                    )}>
                      总体置信度 {invoice.confidence}%
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">{invoice.suspectReasonZh}</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-text-primary">OCR提取数据</span>
                {lowConfidenceFields.length > 0 && (
                  <span className="text-xs text-amber-600">
                    ⚠ {lowConfidenceFields.length}个字段置信度低于70%
                  </span>
                )}
              </div>
              <div className="space-y-1.5">
                {fields.map((field) => {
                  const fieldConf = invoice.fieldConfidences.find(fc => fc.fieldZh === field.labelZh)
                  return (
                    <div key={field.labelZh} className={cn(
                      'flex items-center justify-between px-3 py-2 rounded-lg',
                      fieldConf && fieldConf.confidence < 70 ? 'bg-amber-50 border border-amber-200' : 'bg-gray-50'
                    )}>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-text-muted">{field.labelZh}</span>
                        {fieldConf && fieldConf.confidence < 70 && (
                          <AlertTriangle className="w-3 h-3 text-amber-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-text-primary font-medium">{field.value}</span>
                        {fieldConf && (
                          <div className="flex items-center gap-1.5 w-24">
                            <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={cn(
                                  'h-full rounded-full',
                                  fieldConf.confidence >= 80 ? 'bg-green-500' : fieldConf.confidence >= 60 ? 'bg-amber-500' : 'bg-red-500'
                                )}
                                style={{ width: `${fieldConf.confidence}%` }}
                              />
                            </div>
                            <span className={cn(
                              'text-[10px] font-medium min-w-[28px] text-right',
                              fieldConf.confidence >= 80 ? 'text-green-600' : fieldConf.confidence >= 60 ? 'text-amber-600' : 'text-red-600'
                            )}>
                              {fieldConf.confidence}%
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="mb-4">
              <span className="text-xs font-medium text-text-primary mb-2 block">字段置信度详情</span>
              <div className="grid grid-cols-4 gap-2">
                {invoice.fieldConfidences.map(fc => (
                  <div key={fc.fieldEn} className="bg-gray-50 rounded-lg p-2.5 text-center">
                    <div className="text-[10px] text-text-muted">{fc.fieldEn}</div>
                    <div className={cn(
                      'text-lg font-bold mt-0.5',
                      fc.confidence >= 80 ? 'text-green-600' : fc.confidence >= 60 ? 'text-amber-600' : 'text-red-600'
                    )}>
                      {fc.confidence}%
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                      <div
                        className={cn(
                          'h-1 rounded-full',
                          fc.confidence >= 80 ? 'bg-green-500' : fc.confidence >= 60 ? 'bg-amber-500' : 'bg-red-500'
                        )}
                        style={{ width: `${fc.confidence}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-4 border-t border-border-light">
              <span className="text-xs text-text-muted mb-3 block">确认分类</span>
              <div className="flex gap-3">
                <button
                  onClick={() => onConfirm(invoice.id, 'po')}
                  className="flex-1 h-10 flex items-center justify-center gap-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <CheckCircle size={16} />
                  确认为PO
                </button>
                <button
                  onClick={() => onConfirm(invoice.id, 'non_po')}
                  className="flex-1 h-10 flex items-center justify-center gap-2 text-sm font-medium text-amber-600 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 transition-colors"
                >
                  <CheckCircle size={16} />
                  确认为非PO
                </button>
                <button
                  onClick={() => onConfirm(invoice.id, 'soa')}
                  className="flex-1 h-10 flex items-center justify-center gap-2 text-sm font-medium text-purple-600 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors"
                >
                  <CheckCircle size={16} />
                  确认为SOA
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ClassifyTab() {
  const [searchNo, setSearchNo] = useState('')
  const [searchSupplier, setSearchSupplier] = useState('')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [detailInvoice, setDetailInvoice] = useState<ClassifyInvoice | null>(null)
  const [classifyInvoicesData, setClassifyInvoicesData] = useState<ClassifyInvoice[]>([])

  useEffect(() => { api.processing.getClassify().then(setClassifyInvoicesData) }, [])

  const filteredData = useMemo(() => {
    let data = classifyInvoicesData
    if (searchNo.trim()) {
      data = data.filter((inv) => inv.invoiceNo.toLowerCase().includes(searchNo.trim().toLowerCase()))
    }
    if (searchSupplier.trim()) {
      const kw = searchSupplier.trim().toLowerCase()
      data = data.filter((inv) => inv.supplierName.toLowerCase().includes(kw) || inv.supplierNameEn.toLowerCase().includes(kw))
    }
    return data
  }, [classifyInvoicesData, searchNo, searchSupplier])

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleAll = () => {
    if (selectedIds.size === filteredData.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(filteredData.map((d) => d.id)))
    }
  }

  const handleConfirm = (id: string, type: ClassifyType) => {
    alert(`发票 ${id} 已确认为 ${type === 'po' ? 'PO发票' : type === 'non_po' ? '非PO发票' : 'SOA对账单'}`)
    setDetailInvoice(null)
  }

  const handleBatchConfirm = (type: ClassifyType) => {
    alert(`批量确认 ${selectedIds.size} 条为 ${type === 'po' ? 'PO发票' : type === 'non_po' ? '非PO发票' : 'SOA对账单'}`)
    setSelectedIds(new Set())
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
          {selectedIds.size > 0 && (
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs text-text-muted">已选 {selectedIds.size} 条</span>
              <button onClick={() => handleBatchConfirm('po')} className="h-8 px-3 text-xs text-white bg-primary rounded-lg hover:bg-primary-light">
                批量确认PO
              </button>
              <button onClick={() => handleBatchConfirm('non_po')} className="h-8 px-3 text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100">
                批量确认非PO
              </button>
              <button onClick={() => handleBatchConfirm('soa')} className="h-8 px-3 text-xs text-purple-600 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100">
                批量确认SOA
              </button>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light bg-gray-50/50">
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center w-10">
                  <input
                    type="checkbox"
                    checked={selectedIds.size === filteredData.length && filteredData.length > 0}
                    onChange={toggleAll}
                    className="rounded border-gray-300"
                  />
                </th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">发票号</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">供应商</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">金额</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">AI猜测</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">信心分数</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((inv) => (
                <tr
                  key={inv.id}
                  className={cn(
                    'border-b border-border-light hover:bg-gray-50 cursor-pointer transition-colors',
                    selectedIds.has(inv.id) ? 'bg-primary/5' : ''
                  )}
                  onClick={() => toggleSelect(inv.id)}
                  onDoubleClick={() => setDetailInvoice(inv)}
                >
                  <td className="px-5 py-3 text-center" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedIds.has(inv.id)}
                      onChange={() => toggleSelect(inv.id)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  <td className="px-5 py-3 text-sm text-primary font-medium text-center">{inv.invoiceNo}</td>
                  <td className="px-5 py-3 text-sm text-text-primary text-center">{inv.supplierName}</td>
                  <td className="px-5 py-3 text-sm text-text-primary text-center">{formatAmount(inv.amount, inv.currency)} {inv.currency}</td>
                  <td className="px-5 py-3 text-center">
                    <span className={cn('inline-flex px-2 py-0.5 rounded-full text-xs font-medium', aiGuessStyleMap[inv.aiGuess])}>
                      {inv.aiGuessLabelZh}
                    </span>
                  </td>
                  <td className="px-5 py-3 w-36">
                    <ConfidenceBar value={inv.confidence} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {detailInvoice && (
          <ClassifyDetailModal
            invoice={detailInvoice}
            onClose={() => setDetailInvoice(null)}
            onConfirm={handleConfirm}
          />
        )}
      </div>
    </div>
  )
}
