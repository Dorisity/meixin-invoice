import { useState, useEffect, useMemo } from 'react'
import { cn } from '@/utils/cn'
import type { MatchInvoice, DifferenceType } from '@/types'
import { api } from '@/services/api'
import { RotateCcw, ArrowLeft, CheckCircle, UserCheck, RotateCcw as Undo, AlertTriangle, ZoomIn, ZoomOut, RotateCw, AlertCircle } from 'lucide-react'

function formatAmount(amount: number, currency: string): string {
  if (currency === 'VND' || currency === 'KHR' || currency === 'LAK') {
    return new Intl.NumberFormat('en-US').format(amount)
  }
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)
}

const diffTypeStyleMap: Record<DifferenceType, { bg: string; text: string; border: string; labelZh: string }> = {
  price: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200', labelZh: '价格差异' },
  quantity: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200', labelZh: '数量差异' },
  tax: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200', labelZh: '税金差异' },
  po_missing: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200', labelZh: 'PO缺失' },
  partial_delivery: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200', labelZh: '部分交付' },
}

interface InvoiceLineItem {
  id: string
  itemCode: string
  descriptionZh: string
  descriptionEn: string
  quantity: number
  unitPrice: number
  amount: number
  taxRate: number
  taxAmount: number
  matchedPoLine: number | null
  diffType: DifferenceType | null
}

interface PoLineItem {
  lineNo: number
  itemCode: string
  descriptionZh: string
  descriptionEn: string
  quantity: number
  unitPrice: number
  amount: number
  taxRate: number
  taxAmount: number
  grnQty: number
  grnAmount: number
  grnDate: string
}

interface MatchDetailViewProps {
  invoice: MatchInvoice
  onBack: () => void
}

function MatchDetailView({ invoice, onBack }: MatchDetailViewProps) {
  const [remark, setRemark] = useState('')
  const [zoom, setZoom] = useState(100)
  const [rotation, setRotation] = useState(0)

  const invoiceLines: InvoiceLineItem[] = [
    { id: 'il-1', itemCode: 'RM-VN-001', descriptionZh: '越南咖啡豆 Robusta R1', descriptionEn: 'Vietnam Coffee Bean Robusta R1', quantity: 500, unitPrice: 85000, amount: 42500000, taxRate: 10, taxAmount: 4250000, matchedPoLine: 1, diffType: 'price' },
    { id: 'il-2', itemCode: 'RM-VN-002', descriptionZh: '速溶咖啡粉 3in1 20g×50包', descriptionEn: 'Instant Coffee 3in1 20g×50pk', quantity: 200, unitPrice: 120000, amount: 24000000, taxRate: 10, taxAmount: 2400000, matchedPoLine: 2, diffType: 'quantity' },
    { id: 'il-3', itemCode: 'PK-VN-003', descriptionZh: '铝箔复合包装袋 250g', descriptionEn: 'Aluminum Foil Pouch 250g', quantity: 1000, unitPrice: 8500, amount: 8500000, taxRate: 10, taxAmount: 850000, matchedPoLine: 3, diffType: null },
    { id: 'il-4', itemCode: 'PK-VN-004', descriptionZh: '瓦楞纸箱 40×30×25cm', descriptionEn: 'Corrugated Box 40×30×25cm', quantity: 300, unitPrice: 12000, amount: 3600000, taxRate: 10, taxAmount: 360000, matchedPoLine: null, diffType: 'po_missing' },
  ]

  const poLines: PoLineItem[] = [
    { lineNo: 1, itemCode: 'RM-VN-001', descriptionZh: '越南咖啡豆 Robusta R1', descriptionEn: 'Vietnam Coffee Bean Robusta R1', quantity: 500, unitPrice: 80000, amount: 40000000, taxRate: 10, taxAmount: 4000000, grnQty: 500, grnAmount: 40000000, grnDate: '2026-04-20' },
    { lineNo: 2, itemCode: 'RM-VN-002', descriptionZh: '速溶咖啡粉 3in1 20g×50包', descriptionEn: 'Instant Coffee 3in1 20g×50pk', quantity: 150, unitPrice: 120000, amount: 18000000, taxRate: 10, taxAmount: 1800000, grnQty: 150, grnAmount: 18000000, grnDate: '2026-04-21' },
    { lineNo: 3, itemCode: 'PK-VN-003', descriptionZh: '铝箔复合包装袋 250g', descriptionEn: 'Aluminum Foil Pouch 250g', quantity: 1000, unitPrice: 8500, amount: 8500000, taxRate: 10, taxAmount: 850000, grnQty: 1000, grnAmount: 8500000, grnDate: '2026-04-22' },
  ]

  const invoiceHeaderFields = [
    { key: 'invoiceNo', labelZh: '发票号', value: invoice.invoiceNo },
    { key: 'invoiceDate', labelZh: '发票日期', value: '2026-04-25' },
    { key: 'supplierName', labelZh: '供应商名称', value: invoice.supplierName },
    { key: 'supplierTaxId', labelZh: '供应商税号', value: 'VN-TAX-001234' },
    { key: 'totalAmount', labelZh: '发票总金额', value: `${formatAmount(invoice.amount, invoice.currency)} ${invoice.currency}` },
    { key: 'taxAmount', labelZh: '税额', value: `${formatAmount(Math.round(invoice.amount * 0.1), invoice.currency)} ${invoice.currency}` },
    { key: 'poNo', labelZh: '采购订单号', value: invoice.poNo },
    { key: 'grnNo', labelZh: '收货单号', value: invoice.grnNo },
  ]

  const totalDiffCount = invoiceLines.filter((l) => l.diffType).length

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-border-light flex-shrink-0 bg-white">
        <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-primary transition-colors">
          <ArrowLeft size={16} />
          返回列表
        </button>
        <span className="text-xs text-text-muted">|</span>
        <span className="text-sm font-medium text-text-primary">{invoice.invoiceNo}</span>
        <span className="text-xs text-text-muted">|</span>
        <span className="text-sm text-text-secondary">{invoice.supplierName}</span>
        <span className="text-xs text-text-muted">|</span>
        <span className="text-sm font-medium text-text-primary">{formatAmount(invoice.amount, invoice.currency)} {invoice.currency}</span>
        <span className="text-xs text-text-muted">|</span>
        <span className="inline-flex px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-xs font-medium">
          {invoice.matchSceneLabelZh}
        </span>
        {totalDiffCount > 0 && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-50 text-orange-600 text-xs font-medium whitespace-nowrap">
            <AlertCircle size={12} />
            {totalDiffCount}处差异
          </span>
        )}
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-[28%] border-r border-border-light flex flex-col bg-gray-50/30">
          <div className="flex items-center justify-between px-3 py-2 border-b border-border-light flex-shrink-0">
            <span className="text-xs font-medium text-text-primary">发票影像</span>
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-text-muted w-8 text-center">{zoom}%</span>
              <button onClick={() => setZoom(Math.min(200, zoom + 25))} className="w-6 h-6 flex items-center justify-center rounded hover:bg-gray-100 text-text-muted">
                <ZoomIn size={12} />
              </button>
              <button onClick={() => setRotation((rotation + 90) % 360)} className="w-6 h-6 flex items-center justify-center rounded hover:bg-gray-100 text-text-muted">
                <RotateCw size={12} />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-auto p-3 flex items-start justify-center">
            <div
              className="border border-border-light rounded-lg bg-white shadow-sm"
              style={{ transform: `scale(${zoom / 100}) rotate(${rotation}deg)`, transformOrigin: 'top center' }}
            >
              <div className="w-[240px] p-4 text-[10px] leading-relaxed text-text-primary">
                <div className="text-center mb-3">
                  <div className="font-bold text-sm">HOÁ ĐƠN / INVOICE</div>
                  <div className="text-text-muted">GTGT</div>
                  <div className="border-b border-dashed border-gray-300 my-1" />
                </div>
                <div className="space-y-1 text-[9px]">
                  <div className="flex justify-between"><span className="text-text-muted">Mẫu số / Form:</span><span>01GTKT3/001</span></div>
                  <div className="flex justify-between"><span className="text-text-muted">Ký hiệu / Serial:</span><span>AA/25E</span></div>
                  <div className="flex justify-between"><span className="text-text-muted">Số / No.:</span><span className="font-medium">{invoice.invoiceNo}</span></div>
                  <div className="border-b border-dashed border-gray-300 my-1" />
                  <div className="flex justify-between"><span className="text-text-muted">Ngày / Date:</span><span>25/04/2026</span></div>
                  <div className="flex justify-between"><span className="text-text-muted">Đơn vị bán / Seller:</span><span className="text-right max-w-[140px] truncate">CÔNG TY TNHH MAXX COFFEE VIỆT NAM</span></div>
                  <div className="flex justify-between"><span className="text-text-muted">MST / Tax ID:</span><span>VN-TAX-001234</span></div>
                  <div className="border-b border-dashed border-gray-300 my-1" />
                  <div className="font-medium mb-1">Chi tiết / Details:</div>
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-0.5 text-text-muted">STT</th>
                        <th className="text-left py-0.5 text-text-muted">Hàng hóa</th>
                        <th className="text-right py-0.5 text-text-muted">SL</th>
                        <th className="text-right py-0.5 text-text-muted">ĐG</th>
                        <th className="text-right py-0.5 text-text-muted">TT</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-100"><td className="py-0.5">1</td><td className="py-0.5">Cà phê Robusta R1</td><td className="text-right py-0.5">500</td><td className="text-right py-0.5">85,000</td><td className="text-right py-0.5">42,500,000</td></tr>
                      <tr className="border-b border-gray-100"><td className="py-0.5">2</td><td className="py-0.5">Cà phê hòa tan 3in1</td><td className="text-right py-0.5">200</td><td className="text-right py-0.5">120,000</td><td className="text-right py-0.5">24,000,000</td></tr>
                      <tr className="border-b border-gray-100"><td className="py-0.5">3</td><td className="py-0.5">Túi nhôm 250g</td><td className="text-right py-0.5">1,000</td><td className="text-right py-0.5">8,500</td><td className="text-right py-0.5">8,500,000</td></tr>
                      <tr><td className="py-0.5">4</td><td className="py-0.5">Thùng carton</td><td className="text-right py-0.5">300</td><td className="text-right py-0.5">12,000</td><td className="text-right py-0.5">3,600,000</td></tr>
                    </tbody>
                  </table>
                  <div className="border-t border-gray-300 mt-1 pt-1">
                    <div className="flex justify-between font-medium"><span>Cộng / Subtotal:</span><span>78,600,000</span></div>
                    <div className="flex justify-between"><span>Thuế GTGT 10%:</span><span>7,860,000</span></div>
                    <div className="flex justify-between font-bold text-xs mt-0.5"><span>Tổng / Total:</span><span>86,460,000</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-[36%] border-r border-border-light flex flex-col">
          <div className="flex items-center justify-between px-3 py-2 border-b border-border-light flex-shrink-0">
            <span className="text-xs font-medium text-text-primary">发票结构化数据</span>
            <span className="text-[10px] text-text-muted">只读</span>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            <div>
              <span className="text-[10px] text-blue-600 font-medium">基本信息</span>
              <div className="space-y-1.5 mt-2">
                {invoiceHeaderFields.map((field) => (
                  <div key={field.key} className="flex items-center justify-between">
                    <span className="text-[11px] text-text-muted min-w-[100px]">{field.labelZh}</span>
                    <span className="text-xs font-medium text-text-primary">{field.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50/50 rounded-lg p-2.5 border border-blue-100 mt-3">
              <span className="text-[10px] text-blue-600 font-medium">行项目</span>
              <table className="w-full text-[11px] mt-2">
                <thead>
                  <tr className="border-b border-border-light">
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">物料</th>
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">数量</th>
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">单价</th>
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">金额</th>
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">差异</th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceLines.map((line) => (
                    <tr key={line.id} className={cn('border-b border-border-light last:border-0', line.diffType ? diffTypeStyleMap[line.diffType].bg : '')}>
                      <td className={cn('px-1.5 py-1.5 text-center', line.diffType ? diffTypeStyleMap[line.diffType].text : 'text-text-primary')}>
                        <div className="font-medium">{line.descriptionZh}</div>
                        <div className="text-[9px] text-text-muted">{line.itemCode}</div>
                      </td>
                      <td className={cn('px-1.5 py-1.5 text-center', line.diffType ? diffTypeStyleMap[line.diffType].text : 'text-text-primary')}>
                        {line.quantity}
                      </td>
                      <td className={cn('px-1.5 py-1.5 text-center', line.diffType ? diffTypeStyleMap[line.diffType].text : 'text-text-primary')}>
                        {formatAmount(line.unitPrice, invoice.currency)}
                      </td>
                      <td className={cn('px-1.5 py-1.5 text-center font-medium', line.diffType ? diffTypeStyleMap[line.diffType].text : 'text-text-primary')}>
                        {formatAmount(line.amount, invoice.currency)}
                      </td>
                      <td className="px-1.5 py-1.5 text-center">
                        {line.diffType && (
                          <span className={cn('inline-flex px-1.5 py-0.5 rounded text-[9px] font-medium', diffTypeStyleMap[line.diffType].bg, diffTypeStyleMap[line.diffType].text)}>
                            {diffTypeStyleMap[line.diffType].labelZh}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="w-[36%] flex flex-col">
          <div className="flex items-center justify-between px-3 py-2 border-b border-border-light flex-shrink-0">
            <span className="text-xs font-medium text-text-primary">采购订单 + 收货单</span>
            <span className="text-[10px] text-text-muted">只读</span>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            <div>
              <span className="text-[10px] text-blue-600 font-medium">采购订单</span>
              <div className="mt-2">
                <div className="flex items-center justify-between px-2.5 py-1 bg-gray-50 rounded">
                  <span className="text-[11px] text-text-muted">订单号</span>
                  <span className="text-[10px] text-blue-500">{invoice.poNo}</span>
                </div>
              </div>
              <div className="space-y-1.5 mt-2">
                <div className="flex items-center justify-between px-2.5 py-1 bg-gray-50 rounded">
                  <span className="text-[11px] text-text-muted">供应商</span>
                  <span className="text-[11px] text-text-primary font-medium">MAXX COFFEE VN</span>
                </div>
                <div className="flex items-center justify-between px-2.5 py-1 bg-gray-50 rounded">
                  <span className="text-[11px] text-text-muted">PO日期</span>
                  <span className="text-[11px] text-text-primary">2026-04-10</span>
                </div>
                <div className="flex items-center justify-between px-2.5 py-1 bg-gray-50 rounded">
                  <span className="text-[11px] text-text-muted">付款条件</span>
                  <span className="text-[11px] text-text-primary">Net 30</span>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="border-b border-border-light bg-gray-50/50">
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">行号</th>
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">物料</th>
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">数量</th>
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">单价</th>
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">金额</th>
                  </tr>
                </thead>
                <tbody>
                  {poLines.map((line) => {
                    const matchedInvLine = invoiceLines.find((il) => il.matchedPoLine === line.lineNo)
                    return (
                      <tr key={line.lineNo} className={cn('border-b border-border-light last:border-0', matchedInvLine?.diffType ? 'bg-orange-50/50' : '')}>
                        <td className="px-1.5 py-1.5 text-center text-text-muted">{line.lineNo}</td>
                        <td className="px-1.5 py-1.5 text-center">
                          <div className="font-medium text-text-primary">{line.descriptionZh}</div>
                          <div className="text-[9px] text-text-muted">{line.itemCode}</div>
                        </td>
                        <td className="px-1.5 py-1.5 text-center text-text-primary">{line.quantity}</td>
                        <td className="px-1.5 py-1.5 text-center text-text-primary">{formatAmount(line.unitPrice, invoice.currency)}</td>
                        <td className="px-1.5 py-1.5 text-center text-text-primary font-medium">{formatAmount(line.amount, invoice.currency)}</td>
                      </tr>
                    )
                  })}
                </tbody>
                <tfoot>
                  <tr className="border-t border-border">
                    <td colSpan={4} className="px-1.5 py-1.5 text-right text-[11px] text-text-muted font-medium">PO合计</td>
                    <td className="px-1.5 py-1.5 text-center text-[11px] text-text-primary font-bold">{formatAmount(66500000, invoice.currency)} {invoice.currency}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="bg-green-50 rounded-lg p-2.5 border border-green-100">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-green-600 font-medium">收货单</span>
                <span className="text-[10px] text-green-500">{invoice.grnNo}</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="border-b border-border-light bg-gray-50/50">
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">PO行</th>
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">物料</th>
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">收货数量</th>
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">收货金额</th>
                    <th className="px-1.5 py-1.5 text-text-muted text-center font-medium">收货日期</th>
                  </tr>
                </thead>
                <tbody>
                  {poLines.map((line) => (
                    <tr key={line.lineNo} className="border-b border-border-light last:border-0">
                      <td className="px-1.5 py-1.5 text-center text-text-muted">{line.lineNo}</td>
                      <td className="px-1.5 py-1.5 text-center text-text-primary">{line.descriptionZh}</td>
                      <td className="px-1.5 py-1.5 text-center text-text-primary">{line.grnQty}</td>
                      <td className="px-1.5 py-1.5 text-center text-text-primary font-medium">{formatAmount(line.grnAmount, invoice.currency)}</td>
                      <td className="px-1.5 py-1.5 text-center text-text-secondary">{line.grnDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-orange-50 rounded-lg p-2.5 border border-orange-100">
              <span className="text-[10px] text-orange-600 font-medium">差异摘要</span>
              <div className="mt-2 space-y-2">
                {invoiceLines.filter(l => l.diffType).map((line) => {
                  const style = diffTypeStyleMap[line.diffType!]
                  const poLine = line.matchedPoLine ? poLines.find((p) => p.lineNo === line.matchedPoLine) : null
                  let detail = ''
                  if (line.diffType === 'price') {
                    detail = `发票单价 ${formatAmount(line.unitPrice, invoice.currency)} vs PO单价 ${poLine ? formatAmount(poLine.unitPrice, invoice.currency) : '-'}，差异 +${((line.unitPrice - (poLine?.unitPrice || 0)) / (poLine?.unitPrice || 1) * 100).toFixed(1)}%`
                  } else if (line.diffType === 'quantity') {
                    detail = `发票数量 ${line.quantity} vs PO数量 ${poLine?.quantity || '-'}，差异 +${line.quantity - (poLine?.quantity || 0)} 件`
                  } else if (line.diffType === 'po_missing') {
                    detail = `发票行"${line.descriptionZh}"在PO中无对应项，可能为追加采购`
                  }
                  return (
                    <div key={line.id} className={cn('px-2.5 py-2 rounded-lg border', style.bg, style.border)}>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className={cn('inline-flex px-1.5 py-0.5 rounded text-[9px] font-medium', style.bg, style.text)}>
                          {style.labelZh}
                        </span>
                        <span className="text-[11px] text-text-primary font-medium">{line.descriptionZh}</span>
                      </div>
                      <div className="text-[10px] text-text-secondary">{detail}</div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 border-t border-border-light flex items-center gap-3 flex-shrink-0 bg-white">
        <button className="flex items-center gap-1.5 px-4 py-2 text-sm text-white bg-primary rounded-lg hover:bg-primary-light transition-colors">
          <CheckCircle size={14} />
          批准差异
        </button>
        <button className="flex items-center gap-1.5 px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">
          <UserCheck size={14} />
          转采购部
        </button>
        <button className="flex items-center gap-1.5 px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">
          <Undo size={14} />
          退回修正
        </button>
        <button className="flex items-center gap-1.5 px-4 py-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors">
          <AlertTriangle size={14} />
          标记为异常
        </button>
        <input
          value={remark}
          onChange={e => setRemark(e.target.value)}
          placeholder="备注（选填）"
          maxLength={200}
          className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 w-64"
        />
      </div>
    </div>
  )
}

export function MatchTab() {
  const [searchNo, setSearchNo] = useState('')
  const [searchSupplier, setSearchSupplier] = useState('')
  const [searchDiffType, setSearchDiffType] = useState('')
  const [activeInvoice, setActiveInvoice] = useState<MatchInvoice | null>(null)
  const [matchInvoicesData, setMatchInvoicesData] = useState<MatchInvoice[]>([])

  useEffect(() => { api.processing.getMatch().then(setMatchInvoicesData) }, [])

  const filteredData = useMemo(() => {
    let data = matchInvoicesData
    if (searchNo.trim()) {
      data = data.filter((inv) => inv.invoiceNo.toLowerCase().includes(searchNo.trim().toLowerCase()))
    }
    if (searchSupplier.trim()) {
      const kw = searchSupplier.trim().toLowerCase()
      data = data.filter((inv) => inv.supplierName.toLowerCase().includes(kw) || inv.supplierNameEn.toLowerCase().includes(kw))
    }
    if (searchDiffType) {
      data = data.filter((inv) => inv.differenceTypes.includes(searchDiffType as DifferenceType))
    }
    return data
  }, [matchInvoicesData, searchNo, searchSupplier, searchDiffType])

  if (activeInvoice) {
    return (
      <div className="p-6 h-full flex flex-col">
        <MatchDetailView invoice={activeInvoice} onBack={() => setActiveInvoice(null)} />
      </div>
    )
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
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">差异类型</label>
            <select
              value={searchDiffType}
              onChange={e => setSearchDiffType(e.target.value)}
              className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-32"
            >
              <option value="">全部</option>
              <option value="price">价格差异</option>
              <option value="quantity">数量差异</option>
              <option value="tax">税金差异</option>
              <option value="po_missing">PO缺失</option>
              <option value="partial_delivery">部分交付</option>
            </select>
          </div>
          <button onClick={() => { setSearchNo(''); setSearchSupplier(''); setSearchDiffType('') }} className="h-9 px-4 flex items-center gap-1.5 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50">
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
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">差异类型</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">差异明细</th>
                <th className="px-5 py-3 text-xs font-medium text-text-muted text-center">状态</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((inv) => (
                <tr
                  key={inv.id}
                  className="border-b border-border-light hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => setActiveInvoice(inv)}
                >
                  <td className="px-5 py-3 text-sm text-primary font-medium text-center">{inv.invoiceNo}</td>
                  <td className="px-5 py-3 text-sm text-text-primary text-center">{inv.supplierName}</td>
                  <td className="px-5 py-3 text-center">
                    <div className="flex flex-wrap gap-1 justify-center">
                      {inv.differenceTypes.map((dt) => {
                        const style = diffTypeStyleMap[dt]
                        return (
                          <span key={dt} className={cn('inline-flex px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap', style.bg, style.text)}>
                            {style.labelZh}
                          </span>
                        )
                      })}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-xs text-text-secondary text-center max-w-[200px] truncate">
                    {inv.differenceSummary}
                  </td>
                  <td className="px-5 py-3 text-center">
                    <span className={cn(
                      'inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium',
                      inv.matchStatus === 'reviewed' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                    )}>
                      {inv.matchStatusLabelZh}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
