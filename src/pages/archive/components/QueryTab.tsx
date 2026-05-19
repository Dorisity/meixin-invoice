import { useState, useEffect, useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { ArchiveInvoice } from '@/types'
import { api } from '@/services/api'
import { Search, X, ChevronRight, RotateCcw, Download, FileText } from 'lucide-react'

const archiveStatusStyleMap: Record<string, string> = {
  posted: 'bg-green-50 text-green-600',
  paid: 'bg-blue-50 text-blue-600',
  rejected: 'bg-red-50 text-red-600',
}

function formatAmount(amount: number, currency: string): string {
  if (currency === 'VND' || currency === 'KHR' || currency === 'LAK') {
    return new Intl.NumberFormat('en-US').format(amount)
  }
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
}

const statusProgressMap: Record<string, { step: number; labelZh: string; labelEn: string }[]> = {
  posted: [
    { step: 1, labelZh: '已接收', labelEn: 'Received' },
    { step: 2, labelZh: '已分类', labelEn: 'Classified' },
    { step: 3, labelZh: '已纠错', labelEn: 'Corrected' },
    { step: 4, labelZh: '已匹配', labelEn: 'Matched' },
    { step: 5, labelZh: '已批准', labelEn: 'Approved' },
    { step: 6, labelZh: '已过账', labelEn: 'Posted' },
  ],
  paid: [
    { step: 1, labelZh: '已接收', labelEn: 'Received' },
    { step: 2, labelZh: '已分类', labelEn: 'Classified' },
    { step: 3, labelZh: '已纠错', labelEn: 'Corrected' },
    { step: 4, labelZh: '已匹配', labelEn: 'Matched' },
    { step: 5, labelZh: '已批准', labelEn: 'Approved' },
    { step: 6, labelZh: '已过账', labelEn: 'Posted' },
    { step: 7, labelZh: '已付款', labelEn: 'Paid' },
  ],
  rejected: [
    { step: 1, labelZh: '已接收', labelEn: 'Received' },
    { step: 2, labelZh: '已分类', labelEn: 'Classified' },
    { step: 3, labelZh: '已纠错', labelEn: 'Corrected' },
    { step: 4, labelZh: '已匹配', labelEn: 'Matched' },
    { step: 5, labelZh: '已拒绝', labelEn: 'Rejected' },
  ],
}

interface InvoiceDetailModalProps {
  invoice: ArchiveInvoice
  onClose: () => void
}

function InvoiceDetailModal({ invoice, onClose }: InvoiceDetailModalProps) {
  const progress = statusProgressMap[invoice.status] || statusProgressMap.posted

  const fields = [
    { labelZh: '发票号', value: invoice.invoiceNo },
    { labelZh: '发票日期', value: invoice.invoiceDate },
    { labelZh: '供应商', value: invoice.supplierName },
    { labelZh: '金额', value: `${formatAmount(invoice.amount, invoice.currency)} ${invoice.currency}` },
    { labelZh: '市场', value: invoice.marketLabelZh },
    { labelZh: '过账日期', value: invoice.postedDate || '-' },
    { labelZh: '付款日期', value: invoice.paidDate || '-' },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[680px] max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-light flex-shrink-0">
          <h2 className="text-base font-semibold text-text-primary">发票详情</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>
        <div className="px-6 py-3 border-b border-border-light flex-shrink-0">
          <div className="flex items-center justify-center">
            {progress.map((step, idx) => (
              <div key={step.step} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={cn('w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-medium', idx === progress.length - 1 ? 'bg-primary text-white' : 'bg-primary/10 text-primary')}>
                    {idx === progress.length - 1 ? '●' : idx + 1}
                  </div>
                  <span className="text-[10px] text-text-muted mt-1 text-center leading-tight">{step.labelZh}</span>
                </div>
                {idx < progress.length - 1 && <div className="w-6 h-px bg-primary/20 mx-0.5 mb-4" />}
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-text-primary">基本信息</span>
            <span className={cn('px-2 py-0.5 rounded text-xs font-medium', archiveStatusStyleMap[invoice.status] || 'bg-gray-100 text-gray-500')}>
              {invoice.statusLabelZh}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            {fields.map((f) => (
              <div key={f.labelZh} className="flex flex-col">
                <span className="text-xs text-text-muted">{f.labelZh}</span>
                <span className="text-sm text-text-primary font-medium mt-0.5">{f.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="px-6 py-3 border-t border-border-light flex-shrink-0">
          <button onClick={onClose} className="px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">关闭</button>
        </div>
      </div>
    </div>
  )
}

export function QueryTab() {
  const [invoiceNo, setInvoiceNo] = useState('')
  const [supplierName, setSupplierName] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [amountMin, setAmountMin] = useState('')
  const [amountMax, setAmountMax] = useState('')
  const [statusFilter, setStatusFilter] = useState<string[]>([])
  const [detailInvoice, setDetailInvoice] = useState<ArchiveInvoice | null>(null)
  const [archiveInvoicesData, setArchiveInvoicesData] = useState<ArchiveInvoice[]>([])

  useEffect(() => {
    api.archive.getInvoices().then((res: any) => setArchiveInvoicesData(res.data || res))
  }, [])

  const statusOptions = [
    { value: 'posted', labelZh: '已过账' },
    { value: 'paid', labelZh: '已付款' },
    { value: 'rejected', labelZh: '已拒绝' },
  ]

  const filteredData = useMemo(() => {
    let data = archiveInvoicesData
    if (invoiceNo.trim()) data = data.filter((inv) => inv.invoiceNo.toLowerCase().includes(invoiceNo.trim().toLowerCase()))
    if (supplierName.trim()) {
      const kw = supplierName.trim().toLowerCase()
      data = data.filter((inv) => inv.supplierName.toLowerCase().includes(kw) || inv.supplierNameEn.toLowerCase().includes(kw))
    }
    if (dateFrom) data = data.filter((inv) => inv.invoiceDate >= dateFrom)
    if (dateTo) data = data.filter((inv) => inv.invoiceDate <= dateTo)
    if (amountMin) data = data.filter((inv) => inv.amount >= Number(amountMin))
    if (amountMax) data = data.filter((inv) => inv.amount <= Number(amountMax))
    if (statusFilter.length > 0) data = data.filter((inv) => statusFilter.includes(inv.status))
    return data
  }, [archiveInvoicesData, invoiceNo, supplierName, dateFrom, dateTo, amountMin, amountMax, statusFilter])

  const toggleStatus = (value: string) => {
    setStatusFilter((prev) => prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value])
  }

  const handleReset = () => {
    setInvoiceNo('')
    setSupplierName('')
    setDateFrom('')
    setDateTo('')
    setAmountMin('')
    setAmountMax('')
    setStatusFilter([])
  }

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="bg-white rounded-xl shadow-sm border border-border-light flex-1 flex flex-col overflow-hidden">
        <div className="flex flex-wrap items-end gap-3 px-5 py-3 border-b border-border-light">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">发票号</label>
            <input value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} placeholder="模糊搜索" className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-36" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">供应商</label>
            <input value={supplierName} onChange={(e) => setSupplierName(e.target.value)} placeholder="模糊搜索" className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-36" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">日期范围</label>
            <div className="flex items-center gap-1">
              <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-32" />
              <span className="text-text-muted text-xs">~</span>
              <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-32" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">金额范围</label>
            <div className="flex items-center gap-1">
              <input type="number" value={amountMin} onChange={(e) => setAmountMin(e.target.value)} placeholder="最小" className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-24" />
              <span className="text-text-muted text-xs">~</span>
              <input type="number" value={amountMax} onChange={(e) => setAmountMax(e.target.value)} placeholder="最大" className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-24" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">状态</label>
            <div className="flex items-center gap-2">
              {statusOptions.map((opt) => (
                <label key={opt.value} className="flex items-center gap-1 text-[10px] text-text-secondary cursor-pointer">
                  <input type="checkbox" checked={statusFilter.includes(opt.value)} onChange={() => toggleStatus(opt.value)} className="rounded border-gray-300" />
                  {opt.labelZh}
                </label>
              ))}
            </div>
          </div>
          <button onClick={handleReset} className="h-9 px-4 flex items-center gap-1.5 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50">
            <RotateCcw size={14} />
            重置
          </button>
          <button className="h-9 px-4 flex items-center gap-1.5 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 ml-auto">
            <Download size={14} />
            导出
          </button>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light bg-gray-50/50">
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">发票号</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">供应商</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">金额</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">状态</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">过账日期</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">付款日期</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((inv) => (
                <tr key={inv.id} className="border-b border-border-light hover:bg-gray-50 cursor-pointer transition-colors" onClick={() => setDetailInvoice(inv)}>
                  <td className="px-5 py-3 text-sm text-primary font-medium text-center">{inv.invoiceNo}</td>
                  <td className="px-5 py-3 text-sm text-text-primary text-center">{inv.supplierName}</td>
                  <td className="px-5 py-3 text-sm text-text-primary text-center">{formatAmount(inv.amount, inv.currency)} {inv.currency}</td>
                  <td className="px-5 py-3 text-center">
                    <span className={cn('inline-flex px-2 py-0.5 rounded-full text-xs font-medium', archiveStatusStyleMap[inv.status] || 'bg-gray-100 text-gray-500')}>{inv.statusLabelZh}</span>
                  </td>
                  <td className="px-5 py-3 text-sm text-text-secondary text-center whitespace-nowrap">{inv.postedDate || '-'}</td>
                  <td className="px-5 py-3 text-sm text-text-secondary text-center whitespace-nowrap">{inv.paidDate || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-border-light flex items-center justify-between flex-shrink-0">
          <span className="text-xs text-text-muted">共 {filteredData.length} 条</span>
        </div>
      </div>
      {detailInvoice && <InvoiceDetailModal invoice={detailInvoice} onClose={() => setDetailInvoice(null)} />}
    </div>
  )
}
