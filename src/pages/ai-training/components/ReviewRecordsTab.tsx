import { useState, useEffect, useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { ReviewRecord } from '@/types'
import { api } from '@/services/api'
import { RotateCcw, Download, Eye, CheckCircle, X } from 'lucide-react'

const statusStyleMap: Record<string, string> = {
  pending: 'bg-amber-50 text-amber-600',
  added: 'bg-green-50 text-green-600',
  skipped: 'bg-gray-100 text-gray-500',
}

interface RecordDetailModalProps {
  record: ReviewRecord
  onClose: () => void
}

function RecordDetailModal({ record, onClose }: RecordDetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[600px] max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-light flex-shrink-0">
          <h2 className="text-base font-semibold text-text-primary">修正记录详情</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">发票号</span>
              <span className="text-sm text-text-primary font-medium">{record.invoiceNo}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">修正字段</span>
              <span className="text-sm text-text-primary font-medium">{record.fieldNameZh}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">OCR原值</span>
              <span className="text-sm text-red-600 bg-red-50 px-2 py-0.5 rounded">{record.ocrOriginal}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">人工修正值</span>
              <span className="text-sm text-green-600 bg-green-50 px-2 py-0.5 rounded">{record.manualCorrection}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">供应商</span>
              <span className="text-sm text-text-primary">{record.supplierNameZh}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">修正人</span>
              <span className="text-sm text-text-primary">{record.correctedByZh}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">修正时间</span>
              <span className="text-sm text-text-secondary">{record.correctedAt}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">状态</span>
              <span className={cn('inline-flex px-2 py-0.5 rounded text-xs font-medium w-fit', statusStyleMap[record.status])}>
                {record.statusLabelZh}
              </span>
            </div>
          </div>
        </div>
        <div className="px-6 py-3 border-t border-border-light flex-shrink-0">
          <button onClick={onClose} className="px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">关闭</button>
        </div>
      </div>
    </div>
  )
}

export function ReviewRecordsTab() {
  const [searchNo, setSearchNo] = useState('')
  const [statusFilter, setStatusFilter] = useState<string[]>([])
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [detailRecord, setDetailRecord] = useState<ReviewRecord | null>(null)

  const statusOptions = [
    { value: 'pending', labelZh: '待学习' },
    { value: 'added', labelZh: '已加入' },
    { value: 'skipped', labelZh: '已跳过' },
  ]

  const [reviewRecordsData, setReviewRecordsData] = useState<ReviewRecord[]>([])

  useEffect(() => { api.aiTraining.getReviews().then(setReviewRecordsData) }, [])

  const filteredData = useMemo(() => {
    let data = reviewRecordsData
    if (searchNo.trim()) data = data.filter((r) => r.invoiceNo.toLowerCase().includes(searchNo.trim().toLowerCase()))
    if (statusFilter.length > 0) data = data.filter((r) => statusFilter.includes(r.status))
    return data
  }, [reviewRecordsData, searchNo, statusFilter])

  const toggleStatus = (value: string) => {
    setStatusFilter((prev) => prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value])
  }

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredData.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(filteredData.map((r) => r.id)))
    }
  }

  const pendingCount = filteredData.filter((r) => r.status === 'pending').length

  const handleBatchAdd = () => {
    alert(`已将 ${selectedIds.size} 条记录加入训练集`)
    setSelectedIds(new Set())
  }

  const handleExport = () => {
    alert('导出修正记录')
  }

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="bg-white rounded-xl shadow-sm border border-border-light flex-1 flex flex-col overflow-hidden">
        <div className="flex flex-wrap items-end gap-3 px-5 py-3 border-b border-border-light">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">发票号</label>
            <input value={searchNo} onChange={(e) => setSearchNo(e.target.value)} placeholder="模糊搜索" className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-36" />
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
          <button onClick={() => { setSearchNo(''); setStatusFilter([]) }} className="h-9 px-4 flex items-center gap-1.5 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50">
            <RotateCcw size={14} />
            重置
          </button>
          <button onClick={handleExport} className="h-9 px-4 flex items-center gap-1.5 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50">
            <Download size={14} />
            导出
          </button>
          {selectedIds.size > 0 && (
            <button onClick={handleBatchAdd} className="h-9 px-4 flex items-center gap-1.5 text-sm text-white bg-primary rounded-lg hover:bg-primary-light ml-auto">
              <CheckCircle size={14} />
              批量加入训练集 ({selectedIds.size})
            </button>
          )}
          {pendingCount > 0 && selectedIds.size === 0 && (
            <span className="text-xs text-amber-600 ml-auto">待学习 {pendingCount} 条</span>
          )}
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light bg-gray-50/50">
                <th className="px-4 py-3 text-xs font-medium text-text-muted text-center w-10">
                  <input type="checkbox" checked={selectedIds.size === filteredData.length && filteredData.length > 0} onChange={toggleSelectAll} className="rounded border-gray-300" />
                </th>
                <th className="px-4 py-3 text-xs font-medium text-text-muted text-center">发票号</th>
                <th className="px-4 py-3 text-xs font-medium text-text-muted text-center">修正字段</th>
                <th className="px-4 py-3 text-xs font-medium text-text-muted text-center">OCR原值</th>
                <th className="px-4 py-3 text-xs font-medium text-text-muted text-center">人工修正值</th>
                <th className="px-4 py-3 text-xs font-medium text-text-muted text-center">供应商</th>
                <th className="px-4 py-3 text-xs font-medium text-text-muted text-center">修正人</th>
                <th className="px-4 py-3 text-xs font-medium text-text-muted text-center">修正时间</th>
                <th className="px-4 py-3 text-xs font-medium text-text-muted text-center">状态</th>
                <th className="px-4 py-3 text-xs font-medium text-text-muted text-center">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((record) => (
                <tr key={record.id} className="border-b border-border-light hover:bg-gray-50">
                  <td className="px-4 py-3 text-center" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" checked={selectedIds.has(record.id)} onChange={() => toggleSelect(record.id)} className="rounded border-gray-300" />
                  </td>
                  <td className="px-4 py-3 text-sm text-primary font-medium text-center">{record.invoiceNo}</td>
                  <td className="px-4 py-3 text-sm text-text-primary text-center">{record.fieldNameZh}</td>
                  <td className="px-4 py-3 text-sm text-red-600 text-center">{record.ocrOriginal}</td>
                  <td className="px-4 py-3 text-sm text-green-600 text-center">{record.manualCorrection}</td>
                  <td className="px-4 py-3 text-sm text-text-primary text-center">{record.supplierNameZh}</td>
                  <td className="px-4 py-3 text-sm text-text-primary text-center">{record.correctedByZh}</td>
                  <td className="px-4 py-3 text-sm text-text-secondary text-center whitespace-nowrap">{record.correctedAt}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn('inline-flex px-2 py-0.5 rounded-full text-xs font-medium', statusStyleMap[record.status])}>
                      {record.statusLabelZh}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => setDetailRecord(record)} className="flex items-center gap-1 px-2.5 py-1 text-xs text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors mx-auto">
                      <Eye size={12} />
                      详情
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-border-light flex-shrink-0">
          <span className="text-xs text-text-muted">共 {filteredData.length} 条</span>
        </div>
      </div>
      {detailRecord && <RecordDetailModal record={detailRecord} onClose={() => setDetailRecord(null)} />}
    </div>
  )
}
