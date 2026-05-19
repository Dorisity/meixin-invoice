import { useState, useEffect } from 'react'
import { cn } from '@/utils/cn'
import type { SoaSummary, SoaDiffDetail } from '@/types'
import { api } from '@/services/api'
import { Upload, RefreshCw, CheckCircle, Eye, FileDown, ExternalLink, AlertTriangle, AlertCircle, FileText, X } from 'lucide-react'

function formatAmount(amount: number, currency: string): string {
  if (currency === 'VND' || currency === 'KHR' || currency === 'LAK') {
    return new Intl.NumberFormat('en-US').format(amount)
  }
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
}

const soaStatusStyleMap: Record<string, string> = {
  matched: 'bg-green-50 text-green-600',
  has_diff: 'bg-orange-50 text-orange-600',
  pending: 'bg-amber-50 text-amber-600',
}

const diffTypeStyleMap: Record<string, string> = {
  missing_invoice: 'bg-red-50 text-red-600',
  amount_mismatch: 'bg-orange-50 text-orange-600',
  paid_not_marked: 'bg-blue-50 text-blue-600',
}

const invoiceStatusStyleMap: Record<string, string> = {
  posted: 'bg-green-50 text-green-600',
  paid: 'bg-teal-50 text-teal-600',
  pending_approval: 'bg-amber-50 text-amber-600',
  pending_posting: 'bg-blue-50 text-blue-600',
  rejected: 'bg-gray-100 text-gray-500',
  not_found: 'bg-red-50 text-red-600',
}

interface SoaDetailModalProps {
  summary: SoaSummary
  details: SoaDiffDetail[]
  onClose: () => void
}

function SoaDetailModal({ summary, details, onClose }: SoaDetailModalProps) {
  const missingInvoices = details.filter((d) => d.diffType === 'missing_invoice')
  const amountMismatches = details.filter((d) => d.diffType === 'amount_mismatch')
  const unpaidItems = details.filter((d) => d.isUnpaid)

  const handleExportReport = () => {
    alert(`生成核对报告 - ${summary.supplierName} - ${summary.period}`)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-[900px] max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-light flex-shrink-0">
          <h2 className="text-base font-semibold text-text-primary">SOA对账差异详情</h2>
          <div className="flex items-center gap-2">
            <button onClick={handleExportReport} className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors">
              <FileDown size={12} />
              导出核对报告
            </button>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:bg-gray-100">✕</button>
          </div>
        </div>

        <div className="px-6 py-4 border-b border-border-light flex-shrink-0">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <span className="text-xs text-text-muted">供应商</span>
              <p className="text-sm text-text-primary font-medium">{summary.supplierName}</p>
            </div>
            <div>
              <span className="text-xs text-text-muted">对账期间</span>
              <p className="text-sm text-text-primary font-medium">{summary.period}</p>
            </div>
            <div>
              <span className="text-xs text-text-muted">差异</span>
              <p className="text-sm text-red-600 font-medium">{formatAmount(Math.abs(summary.difference), summary.currency)} {summary.currency}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-3">
            <div className="bg-red-50 rounded-lg p-2.5">
              <span className="text-[10px] font-medium text-red-600">缺失发票</span>
              <p className="text-sm font-bold text-red-700 mt-0.5">{missingInvoices.length} 笔</p>
              <span className="text-[10px] text-red-400 mt-0.5">
                总金额 {formatAmount(missingInvoices.reduce((s, d) => s + d.soaAmount, 0), summary.currency)} {summary.currency}
              </span>
            </div>
            <div className="bg-orange-50 rounded-lg p-2.5">
              <span className="text-[10px] font-medium text-orange-600">金额差异</span>
              <p className="text-sm font-bold text-orange-700 mt-0.5">{amountMismatches.length} 笔</p>
              <span className="text-[10px] text-orange-400 mt-0.5">
                差异金额 {formatAmount(amountMismatches.reduce((s, d) => s + Math.abs(d.diffAmount), 0), summary.currency)} {summary.currency}
              </span>
            </div>
            <div className="bg-blue-50 rounded-lg p-2.5">
              <span className="text-[10px] font-medium text-blue-600">未付款项</span>
              <p className="text-sm font-bold text-blue-700 mt-0.5">{unpaidItems.length} 笔</p>
              <span className="text-[10px] text-blue-400 mt-0.5">
                总金额 {formatAmount(unpaidItems.reduce((s, d) => s + d.soaAmount, 0), summary.currency)} {summary.currency}
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <span className="text-xs font-medium text-text-primary mb-3 block">差异明细（含关联发票状态）</span>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border-light">
                <th className="px-2 py-2 text-xs font-medium text-text-muted text-center">发票号</th>
                <th className="px-2 py-2 text-xs font-medium text-text-muted text-center">SOA日期</th>
                <th className="px-2 py-2 text-xs font-medium text-text-muted text-center">SOA金额</th>
                <th className="px-2 py-2 text-xs font-medium text-text-muted text-center">平台金额</th>
                <th className="px-2 py-2 text-xs font-medium text-text-muted text-center">差异</th>
                <th className="px-2 py-2 text-xs font-medium text-text-muted text-center">差异类型</th>
                <th className="px-2 py-2 text-xs font-medium text-text-muted text-center">平台发票状态</th>
                <th className="px-2 py-2 text-xs font-medium text-text-muted text-center">链接</th>
              </tr>
            </thead>
            <tbody>
              {details.map((d, idx) => (
                <tr key={idx} className="border-b border-border-light hover:bg-gray-50">
                  <td className="px-2 py-2 text-center text-primary font-medium">{d.invoiceNo}</td>
                  <td className="px-2 py-2 text-center text-text-secondary">{d.soaDate}</td>
                  <td className="px-2 py-2 text-center text-text-primary">{formatAmount(d.soaAmount, summary.currency)}</td>
                  <td className="px-2 py-2 text-center text-text-primary">{d.platformAmount ? formatAmount(d.platformAmount, summary.currency) : '-'}</td>
                  <td className={cn('px-2 py-2 text-center font-medium', d.diffAmount > 0 ? 'text-red-600' : d.diffAmount < 0 ? 'text-green-600' : 'text-text-muted')}>
                    {d.diffAmount !== 0 ? `${d.diffAmount > 0 ? '+' : ''}${formatAmount(d.diffAmount, summary.currency)}` : '-'}
                  </td>
                  <td className="px-2 py-2 text-center">
                    <span className={cn('inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap', diffTypeStyleMap[d.diffType])}>
                      {d.diffTypeLabelZh}
                    </span>
                  </td>
                  <td className="px-2 py-2 text-center">
                    {d.linkedInvoiceStatus && d.linkedInvoiceStatusLabelZh ? (
                      <span className={cn('inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium', invoiceStatusStyleMap[d.linkedInvoiceStatus] || 'bg-gray-100 text-gray-500')}>
                        {d.linkedInvoiceStatusLabelZh}
                      </span>
                    ) : (
                      <span className="text-xs text-text-muted">-</span>
                    )}
                  </td>
                  <td className="px-2 py-2 text-center">
                    {d.linkedInvoiceId ? (
                      <button
                        onClick={() => alert(`跳转至发票详情: ${d.invoiceNo} (ID: ${d.linkedInvoiceId})`)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] text-primary bg-primary/5 rounded hover:bg-primary/10 transition-colors"
                      >
                        <ExternalLink size={10} />
                        查看发票
                      </button>
                    ) : (
                      <span className="text-[10px] text-red-500">无关联</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 border-t border-border-light flex items-center justify-end gap-2.5 flex-shrink-0">
          <button onClick={onClose} className="px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">
            确认并关闭
          </button>
          <button onClick={handleExportReport} className="px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-primary-light transition-colors">
            下载核对报告
          </button>
        </div>
      </div>
    </div>
  )
}

export function SoaTab() {
  const [detailSummary, setDetailSummary] = useState<SoaSummary | null>(null)
  const [soaSummariesData, setSoaSummariesData] = useState<SoaSummary[]>([])
  const [soaDiffDetailsData, setSoaDiffDetailsData] = useState<SoaDiffDetail[]>([])

  useEffect(() => {
    api.posting.getSoa().then(setSoaSummariesData)
  }, [])

  useEffect(() => {
    if (detailSummary) {
      api.posting.getSoaDiffs(detailSummary.id).then(setSoaDiffDetailsData)
    }
  }, [detailSummary])

  const handleUpload = () => {
    alert('上传SOA文件 - 支持Excel/CSV格式')
  }

  const handleReconcile = () => {
    alert('执行对账 - 系统自动比对中...')
  }

  const handleExportAll = () => {
    alert('导出全部核对报告')
  }

  const detailData = detailSummary
    ? soaDiffDetailsData.filter((d) => d.soaSummaryId === detailSummary.id)
    : []

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={handleUpload} className="flex items-center gap-1.5 px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-primary-light transition-colors">
            <Upload size={14} />
            上传SOA
          </button>
          <button onClick={handleReconcile} className="flex items-center gap-1.5 px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">
            <RefreshCw size={14} />
            执行对账
          </button>
          <button onClick={handleExportAll} className="flex items-center gap-1.5 px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">
            <FileDown size={14} />
            导出报告
          </button>
        </div>
        <div className="flex items-center gap-4 text-xs text-text-muted">
          <span>对账供应商: {soaSummariesData.length}</span>
          <span className="text-green-600">已匹配: {soaSummariesData.filter(s => s.status === 'matched').length}</span>
          <span className="text-orange-600">有差异: {soaSummariesData.filter(s => s.status === 'has_diff').length}</span>
          <span className="text-red-600">缺失发票: {soaDiffDetailsData.filter(d => d.diffType === 'missing_invoice').length}</span>
          <span className="text-blue-600">未付款项: {soaDiffDetailsData.filter(d => d.isUnpaid).length}</span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light overflow-hidden">
        <div className="px-5 py-3 border-b border-border-light bg-gray-50/50">
          <span className="text-sm font-medium text-text-primary">对账结果</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border-light bg-gray-50/50">
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">供应商</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">对账期间</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">系统应付</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">SOA应收</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">差异</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">状态</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">操作</th>
              </tr>
            </thead>
            <tbody>
              {soaSummariesData.map((s) => {
                const missingCount = soaDiffDetailsData.filter(d => d.soaSummaryId === s.id && d.diffType === 'missing_invoice').length
                const unpaidCount = soaDiffDetailsData.filter(d => d.soaSummaryId === s.id && d.isUnpaid).length
                return (
                  <tr key={s.id} className="border-b border-border-light hover:bg-gray-50">
                    <td className="px-5 py-3 text-center text-text-primary font-medium">{s.supplierName}</td>
                    <td className="px-5 py-3 text-center text-text-secondary">{s.period}</td>
                    <td className="px-5 py-3 text-center text-text-primary">{formatAmount(s.systemTotal, s.currency)} {s.currency}</td>
                <td className="px-5 py-3 text-center text-text-primary">{formatAmount(s.soaTotal, s.currency)} {s.currency}</td>
                <td className="px-5 py-3 text-center">
                  <div className={cn('font-medium', s.difference > 0 ? 'text-red-600' : s.difference < 0 ? 'text-green-600' : 'text-text-muted')}>
                    {s.difference !== 0 ? `${s.difference > 0 ? '+' : ''}${formatAmount(s.difference, s.currency)}` : '✓ 无差异'}
                      </div>
                      {missingCount > 0 && <div className="text-[10px] text-red-500 font-normal mt-0.5">缺失{missingCount}笔</div>}
                      {unpaidCount > 0 && <div className="text-[10px] text-blue-500 font-normal mt-0.5">未付{unpaidCount}笔</div>}
                    </td>
                    <td className="px-5 py-3 text-center">
                      <span className={cn('inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium', soaStatusStyleMap[s.status])}>
                        {s.statusLabelZh}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-center">
                      {s.status === 'has_diff' && (
                        <button
                          onClick={() => setDetailSummary(s)}
                          className="flex items-center gap-1 px-2.5 py-1 text-xs text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors mx-auto"
                        >
                          <Eye size={12} />
                          查看差异
                        </button>
                      )}
                      {s.status === 'matched' && (
                        <span className="text-xs text-green-600">✓ 无差异</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {detailSummary && (
        <SoaDetailModal
          summary={detailSummary}
          details={detailData}
          onClose={() => setDetailSummary(null)}
        />
      )}
    </div>
  )
}
