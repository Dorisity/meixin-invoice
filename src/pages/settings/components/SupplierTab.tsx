import { useState, useEffect, useMemo } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { Supplier, InvoiceTemplate } from '@/types'
import { RefreshCw, Download, Search, Pencil, X, Check } from 'lucide-react'

export function SupplierTab() {
  const [searchText, setSearchText] = useState('')
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [invoiceTemplatesData, setInvoiceTemplatesData] = useState<InvoiceTemplate[]>([])

  useEffect(() => {
    api.settings.getSuppliers().then(setSuppliers)
    api.settings.getTemplates().then(setInvoiceTemplatesData)
  }, [])
  const [syncing, setSyncing] = useState(false)
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null)
  const [editForm, setEditForm] = useState({ alias: '', templateId: '', status: 'active' as 'active' | 'inactive' })

  const filteredSuppliers = useMemo(() => {
    if (!searchText) return suppliers
    const lower = searchText.toLowerCase()
    return suppliers.filter(
      s =>
        s.code.toLowerCase().includes(lower) ||
        s.nameZh.includes(searchText) ||
        s.nameEn.toLowerCase().includes(lower) ||
        s.alias.toLowerCase().includes(lower) ||
        s.taxId.toLowerCase().includes(lower)
    )
  }, [suppliers, searchText])

  const handleSync = () => {
    setSyncing(true)
    setTimeout(() => setSyncing(false), 2000)
  }

  const handleEdit = (supplier: Supplier) => {
    setEditingSupplier(supplier)
    setEditForm({
      alias: supplier.alias,
      templateId: supplier.templateId || '',
      status: supplier.status,
    })
  }

  const handleSave = () => {
    if (!editingSupplier) return
    const template = invoiceTemplatesData.find(t => t.id === editForm.templateId)
    setSuppliers(prev =>
      prev.map(s =>
        s.id === editingSupplier.id
          ? {
              ...s,
              alias: editForm.alias,
              templateId: editForm.templateId || null,
              templateNameZh: template?.nameZh || null,
              templateNameEn: template?.nameEn || null,
              status: editForm.status,
              statusLabelZh: editForm.status === 'active' ? '启用' : '禁用',
              statusLabelEn: editForm.status === 'active' ? 'Active' : 'Inactive',
            }
          : s
      )
    )
    setEditingSupplier(null)
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-3">
          <button
            onClick={handleSync}
            disabled={syncing}
            className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark disabled:opacity-50"
          >
            <RefreshCw className={cn('w-4 h-4', syncing && 'animate-spin')} />
            {syncing ? '同步中...' : '同步供应商'}
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50">
            <Download className="w-4 h-4" />
            导出
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light">
        <div className="p-4 border-b border-border-light">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              placeholder="搜索供应商编码/名称/别名/税号..."
              className="w-full pl-9 pr-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-text-muted">
                <th className="text-left px-4 py-3 font-medium">供应商编码</th>
                <th className="text-left px-4 py-3 font-medium">供应商名称</th>
                <th className="text-left px-4 py-3 font-medium">税号</th>
                <th className="text-left px-4 py-3 font-medium">别名</th>
                <th className="text-left px-4 py-3 font-medium">发票模板</th>
                <th className="text-left px-4 py-3 font-medium">市场</th>
                <th className="text-left px-4 py-3 font-medium">状态</th>
                <th className="text-left px-4 py-3 font-medium">最后同步</th>
                <th className="text-left px-4 py-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredSuppliers.map(supplier => (
                <tr key={supplier.id} className="border-t border-border-light hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs">{supplier.code}</td>
                  <td className="px-4 py-3">
                    <div className="text-text-primary">{supplier.nameZh}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{supplier.taxId}</td>
                  <td className="px-4 py-3">
                    {editingSupplier?.id === supplier.id ? (
                      <input
                        type="text"
                        value={editForm.alias}
                        onChange={e => setEditForm(prev => ({ ...prev, alias: e.target.value }))}
                        className="w-20 px-2 py-1 border border-primary rounded text-sm focus:outline-none"
                      />
                    ) : (
                      <span className="text-primary font-medium">{supplier.alias}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {editingSupplier?.id === supplier.id ? (
                      <select
                        value={editForm.templateId}
                        onChange={e => setEditForm(prev => ({ ...prev, templateId: e.target.value }))}
                        className="px-2 py-1 border border-primary rounded text-sm focus:outline-none"
                      >
                        <option value="">无</option>
                        {invoiceTemplatesData.map(t => (
                          <option key={t.id} value={t.id}>{t.nameZh}</option>
                        ))}
                      </select>
                    ) : supplier.templateNameZh ? (
                      <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded whitespace-nowrap">{supplier.templateNameZh}</span>
                    ) : (
                      <span className="text-xs text-text-muted">-</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs bg-gray-100 text-text-secondary px-2 py-0.5 rounded">
                      {supplier.marketLabelZh}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {editingSupplier?.id === supplier.id ? (
                      <select
                        value={editForm.status}
                        onChange={e => setEditForm(prev => ({ ...prev, status: e.target.value as 'active' | 'inactive' }))}
                        className="px-2 py-1 border border-primary rounded text-sm focus:outline-none"
                      >
                        <option value="active">启用</option>
                        <option value="inactive">禁用</option>
                      </select>
                    ) : (
                      <span className={cn('text-xs px-2 py-0.5 rounded', supplier.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600')}>
                        {supplier.statusLabelZh}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-text-muted">{supplier.lastSyncAt}</td>
                  <td className="px-4 py-3">
                    {editingSupplier?.id === supplier.id ? (
                      <div className="flex items-center gap-1">
                        <button onClick={handleSave} className="p-1 text-green-600 hover:bg-green-50 rounded"><Check className="w-4 h-4" /></button>
                        <button onClick={() => setEditingSupplier(null)} className="p-1 text-red-500 hover:bg-red-50 rounded"><X className="w-4 h-4" /></button>
                      </div>
                    ) : (
                      <button onClick={() => handleEdit(supplier)} className="flex items-center gap-1 text-primary hover:bg-red-50 px-2 py-1 rounded text-xs">
                        <Pencil className="w-3 h-3" />
                        编辑
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border-light flex items-center justify-between">
          <span className="text-xs text-text-muted">共 {filteredSuppliers.length} 条</span>
          <span className="text-xs text-text-muted">最后同步时间：2026-04-26 08:30</span>
        </div>
      </div>
    </div>
  )
}
