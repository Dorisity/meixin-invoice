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
import { Download } from 'lucide-react'

function formatAmount(amount: number, currency: string): string {
  if (currency === 'VND' || currency === 'KHR' || currency === 'LAK') {
    return new Intl.NumberFormat('en-US').format(amount)
  }
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
}

interface InvoiceTableProps {
  data: InboxInvoice[]
  onRowClick: (invoice: InboxInvoice) => void
  onExport: () => void
}

export function InvoiceTable({ data, onRowClick, onExport }: InvoiceTableProps) {
  return (
    <div className="flex-1 flex flex-col">
      <div className="px-5 py-3 flex items-center justify-between border-b border-border-light">
        <span className="text-sm text-text-secondary">
          共 {data.length} 条记录
        </span>
        <button
          onClick={onExport}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Download size={12} />
          导出
        </button>
      </div>
      <div className="overflow-x-auto flex-1">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border-light bg-gray-50/50">
              <th className="px-5 py-3 text-xs font-medium text-text-muted text-center whitespace-nowrap">
                发票号
              </th>
              <th className="px-5 py-3 text-xs font-medium text-text-muted text-center whitespace-nowrap">
                供应商
              </th>
              <th className="px-5 py-3 text-xs font-medium text-text-muted text-center whitespace-nowrap">
                金额
              </th>
              <th className="px-5 py-3 text-xs font-medium text-text-muted text-center whitespace-nowrap">
                币种
              </th>
              <th className="px-5 py-3 text-xs font-medium text-text-muted text-center whitespace-nowrap">
                市场
              </th>
              <th className="px-5 py-3 text-xs font-medium text-text-muted text-center whitespace-nowrap">
                状态
              </th>
              <th className="px-5 py-3 text-xs font-medium text-text-muted text-center whitespace-nowrap">
                提交时间
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((invoice) => (
              <tr
                key={invoice.id}
                onClick={() => onRowClick(invoice)}
                className="border-b border-border-light last:border-0 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <td className="px-5 py-3 text-sm text-primary font-medium text-center whitespace-nowrap">
                  {invoice.invoiceNo}
                </td>
                <td className="px-5 py-3 text-sm text-text-primary text-center whitespace-nowrap">
                  {invoice.supplierName}
                </td>
                <td className="px-5 py-3 text-sm text-text-primary text-center whitespace-nowrap font-medium">
                  {formatAmount(invoice.amount, invoice.currency)}
                </td>
                <td className="px-5 py-3 text-sm text-text-secondary text-center whitespace-nowrap">
                  {invoice.currency}
                </td>
                <td className="px-5 py-3 text-sm text-text-secondary text-center whitespace-nowrap">
                  {invoice.marketLabelZh}
                </td>
                <td className="px-5 py-3 text-center">
                  <span
                    className={cn(
                      'inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium',
                      statusStyleMap[invoice.status] || 'bg-gray-100 text-gray-500'
                    )}
                  >
                    {invoice.statusLabelZh}
                  </span>
                </td>
                <td className="px-5 py-3 text-sm text-text-secondary text-center whitespace-nowrap">
                  {invoice.submittedAt}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-5 py-3 flex items-center justify-between border-t border-border-light">
        <span className="text-xs text-text-muted">
          显示 1-{data.length} 条
        </span>
        <div className="flex items-center gap-1">
          <button className="px-3 py-1 text-xs text-text-muted bg-white border border-border rounded hover:bg-gray-50 transition-colors" disabled>
            上一页
          </button>
          <button className="px-3 py-1 text-xs text-white bg-primary rounded">
            1
          </button>
          <button className="px-3 py-1 text-xs text-text-muted bg-white border border-border rounded hover:bg-gray-50 transition-colors" disabled>
            下一页
          </button>
        </div>
      </div>
    </div>
  )
}
