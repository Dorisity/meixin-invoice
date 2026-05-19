import { useState, useEffect, useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { ApprovalInvoice } from '@/types'
import { api } from '@/services/api'
import { RotateCcw, CheckCircle, XCircle, RotateCcw as Undo, FileText, Upload } from 'lucide-react'

function formatAmount(amount: number, currency: string): string {
  if (currency === 'VND' || currency === 'KHR' || currency === 'LAK') {
    return new Intl.NumberFormat('en-US').format(amount)
  }
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
}

const exceptionStyleMap: Record<string, string> = {
  price: 'bg-orange-50 text-orange-600',
  quantity: 'bg-orange-50 text-orange-600',
  tax: 'bg-amber-50 text-amber-600',
  po_missing: 'bg-red-50 text-red-600',
}

interface ApprovalDetailModalProps {
  invoice: ApprovalInvoice
  onClose: () => void
}

function ApprovalDetailModal({ invoice, onClose }: ApprovalDetailModalProps) {
  const [opinion, setOpinion] = useState('')
  const [action, setAction] = useState<'approve' | 'reject' | 'return' | null>(null)

  const handleAction = (act: 'approve' | 'reject' | 'return') => {
    setAction(act)
  }

  const handleConfirm = () => {
    if (action === 'approve') {
      alert(`批准发票 ${invoice.invoiceNo}，调用D365 API过账`)
    } else if (action === 'reject') {
      alert(`拒绝发票 ${invoice.invoiceNo}，原因：${opinion}`)
    } else if (action === 'return') {
      alert(`退回发票 ${invoice.invoiceNo} 修改，备注：${opinion}`)
    }
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[680px] max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-light flex-shrink-0">
          <h2 className="text-base font-semibold text-text-primary">审批详情</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:bg-gray-100">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 mb-4">
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">发票号</span>
              <span className="text-sm text-text-primary font-medium">{invoice.invoiceNo}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">供应商</span>
              <span className="text-sm text-text-primary font-medium">{invoice.supplierName}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">金额</span>
              <span className="text-sm text-text-primary font-medium">{formatAmount(invoice.amount, invoice.currency)} {invoice.currency}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">异常类型</span>
              <span className={cn('inline-flex px-2 py-0.5 rounded-full text-xs font-medium w-fit', exceptionStyleMap[invoice.exceptionType] || 'bg-gray-100 text-gray-500')}>
                {invoice.exceptionTypeLabelZh}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">申请人</span>
              <span className="text-sm text-text-primary">{invoice.applicant}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-text-muted">申请时间</span>
              <span className="text-sm text-text-primary">{invoice.appliedAt}</span>
            </div>
            <div className="flex flex-col col-span-2">
              <span className="text-xs text-text-muted">申请理由</span>
              <span className="text-sm text-text-primary">{invoice.reason}</span>
            </div>
          </div>

          <div className="mb-4">
            <span className="text-xs font-medium text-text-primary mb-2 block">三方匹配摘要</span>
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="bg-white rounded-lg p-3 border border-border-light">
                <div className="text-text-muted mb-1">发票</div>
                <div>¥100 × 10 = ¥1,000</div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-border-light">
                <div className="text-text-muted mb-1">PO单</div>
                <div>¥95 × 10 = ¥950</div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-border-light">
                <div className="text-text-muted mb-1">GRN单</div>
                <div>¥95 × 10 = ¥950</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs text-text-muted">审批意见</label>
            <textarea
              value={opinion}
              onChange={e => setOpinion(e.target.value)}
              placeholder="请输入审批意见（必填，最大500字符）"
              maxLength={500}
              rows={3}
              className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 resize-none"
            />
          </div>

          <div className="mt-3">
            <label className="text-xs text-text-muted block mb-1.5">附件上传</label>
            <div className="border-2 border-dashed border-border-light rounded-lg p-4 text-center text-text-muted hover:border-primary/50 transition-colors cursor-pointer">
              <Upload className="w-5 h-5 mx-auto mb-1" />
              <span className="text-sm">点击或拖拽上传</span>
              <div className="text-[10px] mt-0.5">支持图片/PDF，单文件≤20MB</div>
            </div>
          </div>
        </div>

        <div className="px-6 py-3 border-t border-border-light flex items-center gap-3 flex-shrink-0">
          {action ? (
            <>
              <span className="text-sm text-text-secondary flex-1">
                {action === 'approve' ? '确认批准？' : action === 'reject' ? '确认拒绝？' : '确认退回修改？'}
              </span>
              <button onClick={handleConfirm} className="px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-primary-light transition-colors">
                确认
              </button>
              <button onClick={() => setAction(null)} className="px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">
                取消
              </button>
            </>
          ) : (
            <>
              <button onClick={() => handleAction('approve')} className="flex items-center gap-1.5 px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-primary-light transition-colors">
                <CheckCircle size={14} />
                批准
              </button>
              <button onClick={() => handleAction('reject')} className="flex items-center gap-1.5 px-4 py-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors">
                <XCircle size={14} />
                拒绝
              </button>
              <button onClick={() => handleAction('return')} className="flex items-center gap-1.5 px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">
                <Undo size={14} />
                退回修改
              </button>
              <button onClick={onClose} className="px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors ml-auto">
                关闭
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export function ApprovalTab() {
  const [searchNo, setSearchNo] = useState('')
  const [searchSupplier, setSearchSupplier] = useState('')
  const [detailInvoice, setDetailInvoice] = useState<ApprovalInvoice | null>(null)
  const [approvalInvoicesData, setApprovalInvoicesData] = useState<ApprovalInvoice[]>([])

  useEffect(() => { api.processing.getApproval().then(setApprovalInvoicesData) }, [])

  const filteredData = useMemo(() => {
    let data = approvalInvoicesData
    if (searchNo.trim()) {
      data = data.filter((inv) => inv.invoiceNo.toLowerCase().includes(searchNo.trim().toLowerCase()))
    }
    if (searchSupplier.trim()) {
      const kw = searchSupplier.trim().toLowerCase()
      data = data.filter((inv) => inv.supplierName.toLowerCase().includes(kw) || inv.supplierNameEn.toLowerCase().includes(kw))
    }
    return data
  }, [approvalInvoicesData, searchNo, searchSupplier])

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
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">异常类型</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">申请人</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">申请时间</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((inv) => (
                <tr
                  key={inv.id}
                  className="border-b border-border-light hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => setDetailInvoice(inv)}
                >
                  <td className="px-5 py-3 text-sm text-primary font-medium text-center">{inv.invoiceNo}</td>
                  <td className="px-5 py-3 text-sm text-text-primary text-center">{inv.supplierName}</td>
                  <td className="px-5 py-3 text-sm text-text-primary text-center">{formatAmount(inv.amount, inv.currency)} {inv.currency}</td>
                  <td className="px-5 py-3 text-center">
                    <span className={cn('inline-flex px-2 py-0.5 rounded-full text-xs font-medium', exceptionStyleMap[inv.exceptionType] || 'bg-gray-100 text-gray-500')}>
                      {inv.exceptionTypeLabelZh}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-text-primary text-center whitespace-nowrap">
                    {inv.applicant}
                  </td>
                  <td className="px-5 py-3 text-sm text-text-secondary text-center whitespace-nowrap">
                    {inv.appliedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {detailInvoice && (
          <ApprovalDetailModal
            invoice={detailInvoice}
            onClose={() => setDetailInvoice(null)}
          />
        )}
      </div>
    </div>
  )
}
