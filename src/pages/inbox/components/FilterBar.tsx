import { Search, RotateCcw } from 'lucide-react'

interface FilterBarProps {
  invoiceNo: string
  supplierName: string
  dateFrom: string
  dateTo: string
  amountMin: string
  amountMax: string
  onInvoiceNoChange: (value: string) => void
  onSupplierNameChange: (value: string) => void
  onDateFromChange: (value: string) => void
  onDateToChange: (value: string) => void
  onAmountMinChange: (value: string) => void
  onAmountMaxChange: (value: string) => void
  onSearch: () => void
  onReset: () => void
}

export function FilterBar({
  invoiceNo,
  supplierName,
  dateFrom,
  dateTo,
  amountMin,
  amountMax,
  onInvoiceNoChange,
  onSupplierNameChange,
  onDateFromChange,
  onDateToChange,
  onAmountMinChange,
  onAmountMaxChange,
  onSearch,
  onReset,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-end gap-3 py-4 px-5">
      <div className="flex flex-col gap-1">
        <label className="text-xs text-text-muted">
          发票号
        </label>
        <input
          type="text"
          value={invoiceNo}
          onChange={(e) => onInvoiceNoChange(e.target.value)}
          placeholder="模糊搜索"
          className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 w-44"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs text-text-muted">
          供应商
        </label>
        <input
          type="text"
          value={supplierName}
          onChange={(e) => onSupplierNameChange(e.target.value)}
          placeholder="模糊搜索"
          className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 w-44"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs text-text-muted">
          日期范围
        </label>
        <div className="flex items-center gap-1">
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => onDateFromChange(e.target.value)}
            className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 w-36"
          />
          <span className="text-text-muted text-xs">~</span>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => onDateToChange(e.target.value)}
            className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 w-36"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs text-text-muted">
          金额范围
        </label>
        <div className="flex items-center gap-1">
          <input
            type="number"
            value={amountMin}
            onChange={(e) => onAmountMinChange(e.target.value)}
            placeholder="最小"
            className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 w-28"
          />
          <span className="text-text-muted text-xs">~</span>
          <input
            type="number"
            value={amountMax}
            onChange={(e) => onAmountMaxChange(e.target.value)}
            placeholder="最大"
            className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 w-28"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 pb-0.5">
        <button
          onClick={onSearch}
          className="h-9 px-4 flex items-center gap-1.5 text-sm text-white bg-primary rounded-lg hover:bg-primary-light transition-colors"
        >
          <Search size={14} />
          查询
        </button>
        <button
          onClick={onReset}
          className="h-9 px-4 flex items-center gap-1.5 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors"
        >
          <RotateCcw size={14} />
          重置
        </button>
      </div>
    </div>
  )
}
