import type { RecentInvoice } from '@/types'
import { cn } from '@/utils/cn'
import { useNavigate } from 'react-router-dom'

const statusStyleMap: Record<string, string> = {
  pending_classify: 'bg-blue-50 text-blue-600',
  pending_correction: 'bg-amber-50 text-amber-600',
  pending_match: 'bg-primary/8 text-primary',
  pending_approval: 'bg-red-50 text-red-600',
  pending_posting: 'bg-green-50 text-green-600',
  posted: 'bg-emerald-50 text-emerald-600',
  rejected: 'bg-gray-100 text-gray-500',
}

function formatAmount(amount: number, currency: string): string {
  if (currency === 'VND' || currency === 'KHR' || currency === 'LAK') {
    return new Intl.NumberFormat('en-US').format(amount)
  }
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
}

interface RecentInvoiceListProps {
  data: RecentInvoice[]
}

export function RecentInvoiceList({ data }: RecentInvoiceListProps) {
  const navigate = useNavigate()

  return (
    <div className="bg-white rounded-xl shadow-sm border border-border-light">
      <div className="px-5 py-4 border-b border-border-light flex items-center justify-between">
        <h3 className="text-sm font-medium text-text-primary">
          近期发票
        </h3>
        <button
          onClick={() => navigate('/inbox')}
          className="text-xs text-primary hover:text-primary-light transition-colors"
        >
          查看全部 →
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border-light">
              <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">
                发票号
              </th>
              <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">
                供应商
              </th>
              <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">
                金额
              </th>
              <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">
                状态
              </th>
              <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">
                提交时间
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((invoice) => (
              <tr
                key={invoice.id}
                className="border-b border-border-light last:border-0 hover:bg-gray-50 transition-colors cursor-pointer"
                style={{ minHeight: '52px' }}
              >
                <td className="px-5 py-3 text-sm text-primary font-medium text-center whitespace-nowrap">
                  {invoice.invoiceNo}
                </td>
                <td className="px-5 py-3 text-sm text-text-primary text-center whitespace-nowrap">
                  <div>{invoice.supplierName}</div>
                </td>
                <td className="px-5 py-3 text-sm text-text-primary text-center whitespace-nowrap">
                  <span className="font-medium">{formatAmount(invoice.amount, invoice.currency)}</span>
                  <span className="text-xs text-text-muted ml-1">{invoice.currency}</span>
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
    </div>
  )
}
