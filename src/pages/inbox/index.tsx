import { useState, useEffect, useMemo, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { InboxTabs } from './components/InboxTabs'
import { FilterBar } from './components/FilterBar'
import { InvoiceTable } from './components/InvoiceTable'
import { InvoiceDetailModal } from './components/InvoiceDetailModal'
import { api } from '@/services/api'
import type { InboxTabId, InboxInvoice, InboxTab } from '@/types'

const tabStatusMap: Record<InboxTabId, InboxInvoice['status'][]> = {
  all: [],
  in_progress: ['pending_classify', 'pending_correction', 'pending_match', 'pending_approval', 'pending_posting'],
  completed: ['completed', 'posted'],
  rejected: ['rejected'],
  exception: ['exception'],
  paid: ['paid'],
}

export default function InboxPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialTab = (searchParams.get('tab') as InboxTabId) || 'all'
  const [activeTab, setActiveTab] = useState<InboxTabId>(initialTab)
  const [selectedInvoice, setSelectedInvoice] = useState<InboxInvoice | null>(null)
  const [invoices, setInvoices] = useState<InboxInvoice[]>([])
  const [tabs, setTabs] = useState<InboxTab[]>([])

  const [invoiceNo, setInvoiceNo] = useState('')
  const [supplierName, setSupplierName] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [amountMin, setAmountMin] = useState('')
  const [amountMax, setAmountMax] = useState('')

  useEffect(() => {
    api.inbox.getTabs().then(setTabs)
    api.inbox.getInvoices().then((res) => setInvoices(res.data || res))
  }, [])

  const filteredData = useMemo(() => {
    let data = invoices

    if (activeTab !== 'all') {
      const allowedStatuses = tabStatusMap[activeTab]
      data = data.filter((inv) => allowedStatuses.includes(inv.status))
    }

    if (invoiceNo.trim()) {
      data = data.filter((inv) =>
        inv.invoiceNo.toLowerCase().includes(invoiceNo.trim().toLowerCase())
      )
    }

    if (supplierName.trim()) {
      const keyword = supplierName.trim().toLowerCase()
      data = data.filter(
        (inv) =>
          inv.supplierName.toLowerCase().includes(keyword) ||
          inv.supplierNameEn.toLowerCase().includes(keyword)
      )
    }

    if (dateFrom) {
      data = data.filter((inv) => inv.invoiceDate >= dateFrom)
    }

    if (dateTo) {
      data = data.filter((inv) => inv.invoiceDate <= dateTo)
    }

    if (amountMin) {
      data = data.filter((inv) => inv.amount >= Number(amountMin))
    }

    if (amountMax) {
      data = data.filter((inv) => inv.amount <= Number(amountMax))
    }

    return data
  }, [activeTab, invoices, invoiceNo, supplierName, dateFrom, dateTo, amountMin, amountMax])

  const handleTabChange = useCallback((tabId: InboxTabId) => {
    setActiveTab(tabId)
    setSearchParams({ tab: tabId })
  }, [setSearchParams])

  const handleSearch = useCallback(() => {}, [])

  const handleReset = useCallback(() => {
    setInvoiceNo('')
    setSupplierName('')
    setDateFrom('')
    setDateTo('')
    setAmountMin('')
    setAmountMax('')
  }, [])

  const handleExport = useCallback(() => {
    alert('导出功能 - 将当前列表导出为Excel')
  }, [])

  return (
    <div className="p-6 h-full flex flex-col">

      <div className="bg-white rounded-xl shadow-sm border border-border-light flex-1 flex flex-col overflow-hidden">
        <InboxTabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />

        <FilterBar
          invoiceNo={invoiceNo}
          supplierName={supplierName}
          dateFrom={dateFrom}
          dateTo={dateTo}
          amountMin={amountMin}
          amountMax={amountMax}
          onInvoiceNoChange={setInvoiceNo}
          onSupplierNameChange={setSupplierName}
          onDateFromChange={setDateFrom}
          onDateToChange={setDateTo}
          onAmountMinChange={setAmountMin}
          onAmountMaxChange={setAmountMax}
          onSearch={handleSearch}
          onReset={handleReset}
        />

        <InvoiceTable
          data={filteredData}
          onRowClick={setSelectedInvoice}
          onExport={handleExport}
        />
      </div>

      {selectedInvoice && (
        <InvoiceDetailModal
          invoice={selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
        />
      )}
    </div>
  )
}
