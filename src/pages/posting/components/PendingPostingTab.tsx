import { useState, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { PostingInvoice } from '@/types'
import { RefreshCw, Wrench, Send, ChevronDown, ChevronUp, Copy, FileDown, CheckCircle, X, AlertTriangle, Info } from 'lucide-react'

function formatAmount(amount: number, currency: string): string {
  if (currency === 'VND' || currency === 'KHR' || currency === 'LAK') {
    return new Intl.NumberFormat('en-US').format(amount)
  }
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
}

const errorTypeStyleMap: Record<string, string> = {
  api_timeout: 'bg-amber-50 text-amber-600',
  data_validation: 'bg-red-50 text-red-600',
  network_error: 'bg-orange-50 text-orange-600',
}

const supplierCodeMap: Record<string, string> = {
  'pst-001': 'D365-VN-00123',
  'pst-002': 'D365-TH-00456',
  'pst-003': 'D365-SG-00789',
  'pst-004': 'D365-KH-01012',
  'pst-005': 'D365-LA-01345',
}

interface ManualPostModalProps {
  invoice: PostingInvoice
  onClose: () => void
}

function ManualPostModal({ invoice, onClose }: ManualPostModalProps) {
  const [reason, setReason] = useState('')
  const [showConfirm, setShowConfirm] = useState(false)
  const [copied, setCopied] = useState(false)
  const [posted, setPosted] = useState(false)

  const supplierCode = supplierCodeMap[invoice.id] || 'D365-UNKNOWN'
  const lineItemCount = (() => {
    const hash = invoice.id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0)
    return (hash % 5) + 2
  })()

  const invoiceInfoLines = [
    { labelZh: '发票号', value: invoice.invoiceNo },
    { labelZh: '供应商名称', value: invoice.supplierName },
    { labelZh: '供应商编码', value: supplierCode },
    { labelZh: '总金额', value: `${formatAmount(invoice.amount, invoice.currency)} ${invoice.currency}` },
    { labelZh: '发票日期', value: invoice.failedAt.split(' ')[0] },
    { labelZh: '行项目数量', value: `${lineItemCount} 行` },
  ]

  const handleCopy = () => {
    const text = invoiceInfoLines.map(l => `${l.labelZh}: ${l.value}`).join('\n')
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleConfirmPost = () => {
    if (!reason.trim()) {
      setShowConfirm(true)
      return
    }
    setPosted(true)
  }

  const handleForceConfirm = () => {
    setPosted(true)
    setShowConfirm(false)
  }

  if (posted) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
        <div className="bg-white rounded-2xl shadow-2xl w-[480px] overflow-hidden">
          <div className="p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-50 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-2">手动过账确认成功</h3>
            <p className="text-sm text-text-secondary mb-1">
              发票 <span className="text-primary font-medium">{invoice.invoiceNo}</span> 已标记为"已过账"
            </p>
            <p className="text-xs text-text-muted mb-6">
              该发票已从待过账队列中移除。
            </p>
            {reason.trim() && (
              <div className="bg-gray-50 rounded-lg p-3 mb-6 text-left">
                <span className="text-[10px] text-text-muted block mb-1">手动过账原因</span>
                <span className="text-xs text-text-primary">{reason}</span>
              </div>
            )}
            <button
              onClick={onClose}
              className="px-6 py-2.5 text-sm text-white bg-primary rounded-lg hover:bg-primary-light transition-colors"
            >
              完成
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-[560px] max-h-[90vh] overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-light">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
              <Send className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-text-primary">手动过账</h3>
              <span className="text-[10px] text-text-muted">在D365中手动创建发票后确认</span>
            </div>
          </div>
          <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-lg text-text-muted hover:bg-gray-100">
            <X size={14} />
          </button>
        </div>

        <div className="px-6 py-4 space-y-4 max-h-[calc(90vh-140px)] overflow-y-auto">
          <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
            <p className="text-xs text-blue-700 font-medium">请前往D365手动创建发票</p>
            <p className="text-[10px] text-blue-600 mt-1">
              由于自动过账失败，您需要在D365系统中手动录入此发票信息。完成后请返回本页面点击"确认已过账"。
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-text-primary">发票信息确认</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleCopy}
                  className={cn(
                    'flex items-center gap-1 px-2.5 py-1 text-[10px] rounded-lg transition-colors',
                    copied ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-text-secondary hover:bg-gray-100'
                  )}
                >
                  <Copy size={10} />
                  {copied ? '已复制' : '复制发票信息'}
                </button>
                <button className="flex items-center gap-1 px-2.5 py-1 text-[10px] rounded-lg bg-gray-50 text-text-secondary hover:bg-gray-100 transition-colors">
                  <FileDown size={10} />
                  导出为PDF
                </button>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg border border-border-light divide-y divide-border-light">
              {invoiceInfoLines.map((line) => (
                <div key={line.labelZh} className="flex items-center justify-between px-3.5 py-2.5">
                  <span className="text-xs text-text-muted">{line.labelZh}</span>
                  <span className="text-xs text-text-primary font-medium">{line.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-xs font-medium text-text-primary">手动过账原因</span>
              <span className="text-[10px] text-text-muted">(选填)</span>
            </div>
            <textarea
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="请说明为什么需要手动过账，例如：D365接口持续超时，业务紧急需先手动处理..."
              rows={3}
              maxLength={200}
              className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 resize-none"
            />
            <div className="flex items-center justify-between mt-1">
              <span className="text-[10px] text-text-muted">建议填写，用于审计追踪</span>
              <span className={cn('text-[10px]', reason.length >= 180 ? 'text-amber-500' : 'text-text-muted')}>
                {reason.length}/200
              </span>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-border-light flex items-center justify-end gap-2.5 bg-gray-50/50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleConfirmPost}
            className="px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-primary-light transition-colors"
          >
            确认已过账
          </button>
        </div>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40" onClick={() => setShowConfirm(false)}>
          <div className="bg-white rounded-xl shadow-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-amber-50 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-amber-500" />
              </div>
              <h4 className="text-sm font-bold text-text-primary mb-2">未填写手动过账原因</h4>
              <p className="text-xs text-text-secondary mb-1">
                建议填写手动过账原因，以便后续审计追踪。
              </p>
              <p className="text-[10px] text-text-muted mb-5">
                建议提供原因以便审计追踪。
              </p>
              <div className="flex items-center justify-center gap-2.5">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  返回填写
                </button>
                <button
                  onClick={handleForceConfirm}
                  className="px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-primary-light transition-colors"
                >
                  仍然确认
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function PendingPostingTab() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [retryingIds, setRetryingIds] = useState<Set<string>>(new Set())
  const [manualPostInvoice, setManualPostInvoice] = useState<PostingInvoice | null>(null)
  const [postingInvoicesData, setPostingInvoicesData] = useState<PostingInvoice[]>([])

  useEffect(() => { api.posting.getPending().then(setPostingInvoicesData) }, [])

  const selectedInvoice = postingInvoicesData.find((inv) => inv.id === selectedId)

  const handleRetry = (id: string) => {
    setRetryingIds((prev) => new Set(prev).add(id))
    setTimeout(() => {
      setRetryingIds((prev) => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
      alert(`发票 ${id} 重试完成`)
    }, 2000)
  }

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="bg-white rounded-xl shadow-sm border border-border-light flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light bg-gray-50/50">
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">发票号</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">供应商</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">金额</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">失败时间</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">错误类型</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">重试次数</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">操作</th>
              </tr>
            </thead>
            <tbody>
              {postingInvoicesData.map((inv) => (
                <tr
                  key={inv.id}
                  className={cn(
                    'border-b border-border-light hover:bg-gray-50 cursor-pointer transition-colors',
                    selectedId === inv.id ? 'bg-primary/5' : ''
                  )}
                  onClick={() => setSelectedId(selectedId === inv.id ? null : inv.id)}
                >
                  <td className="px-5 py-3 text-sm text-primary font-medium text-center">{inv.invoiceNo}</td>
                  <td className="px-5 py-3 text-sm text-text-primary text-center">{inv.supplierName}</td>
                  <td className="px-5 py-3 text-sm text-text-primary text-center">{formatAmount(inv.amount, inv.currency)} {inv.currency}</td>
                  <td className="px-5 py-3 text-sm text-text-secondary text-center">{inv.failedAt}</td>
                  <td className="px-5 py-3 text-center">
                    <span className={cn('inline-flex px-2 py-0.5 rounded-full text-xs font-medium', errorTypeStyleMap[inv.errorType])}>
                      {inv.errorTypeLabelZh}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-text-secondary text-center">{inv.retryCount}</td>
                  <td className="px-5 py-3 text-center" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => handleRetry(inv.id)}
                        disabled={retryingIds.has(inv.id)}
                        className={cn(
                          'flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg transition-colors',
                          retryingIds.has(inv.id)
                            ? 'bg-gray-100 text-text-muted cursor-wait'
                            : 'bg-primary/5 text-primary hover:bg-primary/10'
                        )}
                      >
                        <RefreshCw size={10} className={retryingIds.has(inv.id) ? 'animate-spin' : ''} />
                        {retryingIds.has(inv.id) ? '重试中...' : '重试'}
                      </button>
                      <button
                        onClick={() => setManualPostInvoice(inv)}
                        className="flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg bg-amber-50 text-amber-600 hover:bg-amber-100 transition-colors"
                      >
                        <Wrench size={10} />
                        修复
                      </button>
                      <button
                        onClick={() => setManualPostInvoice(inv)}
                        className="flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                      >
                        <Send size={10} />
                        手动
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedInvoice && (
          <div className="border-t border-border-light p-4 bg-gray-50/30 flex-shrink-0">
            <div className="flex items-center gap-2 mb-3">
              <Info size={14} className="text-primary" />
              <span className="text-xs font-medium text-text-primary">错误详情</span>
              <span className="text-xs text-text-muted">—</span>
              <span className="text-xs text-primary font-medium">{selectedInvoice.invoiceNo}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div className="bg-white rounded-lg p-3 border border-border-light">
                <span className="text-[10px] text-text-muted block mb-1">错误信息</span>
                <code className="text-xs text-red-600 break-all">{selectedInvoice.errorDetail}</code>
              </div>
              <div className="bg-white rounded-lg p-3 border border-border-light">
                <span className="text-[10px] text-text-muted block mb-1">D365响应</span>
                <code className="text-[10px] text-text-secondary break-all">{selectedInvoice.d365Response}</code>
              </div>
            </div>
          </div>
        )}
      </div>

      {manualPostInvoice && (
        <ManualPostModal
          invoice={manualPostInvoice}
          onClose={() => setManualPostInvoice(null)}
        />
      )}
    </div>
  )
}
