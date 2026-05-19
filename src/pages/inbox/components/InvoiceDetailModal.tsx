import { X, FileText, Download } from 'lucide-react'
import { cn } from '@/utils/cn'
import type { InboxInvoice } from '@/types'

const statusStyleMap: Record<string, string> = {
  pending_classify: 'bg-purple-50 text-purple-600',
  pending_correction: 'bg-amber-50 text-amber-600',
  pending_match: 'bg-blue-50 text-blue-600',
  pending_approval: 'bg-orange-50 text-orange-600',
  pending_posting: 'bg-cyan-50 text-cyan-600',
  posted: 'bg-green-50 text-green-600',
  rejected: 'bg-red-50 text-red-600',
  paid: 'bg-emerald-50 text-emerald-600',
  exception: 'bg-rose-50 text-rose-600',
  completed: 'bg-green-50 text-green-600',
}

interface InvoiceDetailModalProps {
  invoice: InboxInvoice
  onClose: () => void
}

function formatAmount(amount: number, currency: string): string {
  if (currency === 'VND' || currency === 'KHR' || currency === 'LAK') {
    return new Intl.NumberFormat('en-US').format(amount)
  }
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
}

const statusProgressMap: Record<string, { step: number; labelZh: string; labelEn: string }[]> = {
  pending_classify: [
    { step: 1, labelZh: '已接收', labelEn: 'Received' },
    { step: 2, labelZh: '待分类', labelEn: 'To Classify' },
  ],
  pending_correction: [
    { step: 1, labelZh: '已接收', labelEn: 'Received' },
    { step: 2, labelZh: '已分类', labelEn: 'Classified' },
    { step: 3, labelZh: '待纠错', labelEn: 'To Correct' },
  ],
  pending_match: [
    { step: 1, labelZh: '已接收', labelEn: 'Received' },
    { step: 2, labelZh: '已分类', labelEn: 'Classified' },
    { step: 3, labelZh: '已纠错', labelEn: 'Corrected' },
    { step: 4, labelZh: '待匹配', labelEn: 'To Match' },
  ],
  pending_approval: [
    { step: 1, labelZh: '已接收', labelEn: 'Received' },
    { step: 2, labelZh: '已分类', labelEn: 'Classified' },
    { step: 3, labelZh: '已纠错', labelEn: 'Corrected' },
    { step: 4, labelZh: '已匹配', labelEn: 'Matched' },
    { step: 5, labelZh: '待审批', labelEn: 'To Approve' },
  ],
  pending_posting: [
    { step: 1, labelZh: '已接收', labelEn: 'Received' },
    { step: 2, labelZh: '已分类', labelEn: 'Classified' },
    { step: 3, labelZh: '已纠错', labelEn: 'Corrected' },
    { step: 4, labelZh: '已匹配', labelEn: 'Matched' },
    { step: 5, labelZh: '已批准', labelEn: 'Approved' },
    { step: 6, labelZh: '待过账', labelEn: 'To Post' },
  ],
  completed: [
    { step: 1, labelZh: '已接收', labelEn: 'Received' },
    { step: 2, labelZh: '已分类', labelEn: 'Classified' },
    { step: 3, labelZh: '已纠错', labelEn: 'Corrected' },
    { step: 4, labelZh: '已匹配', labelEn: 'Matched' },
    { step: 5, labelZh: '已批准', labelEn: 'Approved' },
    { step: 6, labelZh: '已过账', labelEn: 'Posted' },
  ],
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
  exception: [
    { step: 1, labelZh: '已接收', labelEn: 'Received' },
    { step: 2, labelZh: '异常', labelEn: 'Exception' },
  ],
}

export function InvoiceDetailModal({ invoice, onClose }: InvoiceDetailModalProps) {
  const progress = statusProgressMap[invoice.status] || statusProgressMap.pending_classify

  const detailFields = [
    { labelZh: '发票号', labelEn: 'Invoice No.', value: invoice.invoiceNo },
    { labelZh: '发票日期', labelEn: 'Invoice Date', value: invoice.invoiceDate },
    { labelZh: '供应商名称', labelEn: 'Supplier Name', value: invoice.supplierName },
    { labelZh: '供应商税号', labelEn: 'Tax ID', value: invoice.supplierTaxId },
    { labelZh: '发票金额', labelEn: 'Amount', value: `${formatAmount(invoice.amount, invoice.currency)} ${invoice.currency}` },
    { labelZh: '税额', labelEn: 'Tax Amount', value: `${formatAmount(invoice.taxAmount, invoice.currency)} ${invoice.currency}` },
    { labelZh: '采购订单号', labelEn: 'PO No.', value: invoice.poNo || '-' },
    { labelZh: '市场', labelEn: 'Market', value: invoice.marketLabelZh },
    { labelZh: '提交时间', labelEn: 'Submitted At', value: invoice.submittedAt },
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
                  <div className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-medium',
                    idx === progress.length - 1
                      ? 'bg-primary text-white'
                      : 'bg-primary/10 text-primary'
                  )}>
                    {idx === progress.length - 1 ? '●' : idx + 1}
                  </div>
                  <span className="text-[10px] text-text-muted mt-1 text-center leading-tight">
                    {step.labelZh}
                  </span>
                </div>
                {idx < progress.length - 1 && (
                  <div className="w-6 h-px bg-primary/20 mx-0.5 mb-4" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileText size={16} className="text-primary" />
              <span className="text-sm font-medium text-text-primary">基本信息</span>
            </div>
            <span className={cn(
              'px-2 py-0.5 rounded text-xs font-medium',
              statusStyleMap[invoice.status] || 'bg-gray-100 text-gray-500'
            )}>
              {invoice.statusLabelZh}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            {detailFields.map((field) => (
              <div key={field.labelEn} className="flex flex-col">
                <span className="text-xs text-text-muted">{field.labelZh}</span>
                <span className="text-sm text-text-primary font-medium mt-0.5">{field.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-3 border-t border-border-light flex items-center justify-between flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors"
          >
            关闭
          </button>
          <button className="px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-1.5">
            <Download size={14} />
            下载附件
          </button>
        </div>
      </div>
    </div>
  )
}
