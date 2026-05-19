import { useState, useEffect, useMemo } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import { RotateCcw, Download } from 'lucide-react'

export function AuditTab() {
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [userFilter, setUserFilter] = useState('')
  const [actionFilter, setActionFilter] = useState<string[]>([])
  const [invoiceNoFilter, setInvoiceNoFilter] = useState('')
  const [auditLogsData, setAuditLogsData] = useState<any[]>([])

  const auditActionStyleMap: Record<string, string> = {
    approve: 'bg-green-50 text-green-600',
    modify: 'bg-blue-50 text-blue-600',
    classify: 'bg-purple-50 text-purple-600',
    reject: 'bg-red-50 text-red-600',
    post: 'bg-emerald-50 text-emerald-600',
    export: 'bg-cyan-50 text-cyan-600',
    sync: 'bg-indigo-50 text-indigo-600',
    login: 'bg-gray-50 text-gray-600',
  }

  useEffect(() => {
    api.archive.getAudit().then((res: any) => setAuditLogsData(res.data || res))
  }, [])

  const actionOptions = [
    { value: 'login', labelZh: '登录' },
    { value: 'classify', labelZh: 'AI分类' },
    { value: 'modify', labelZh: '修改' },
    { value: 'approve', labelZh: '审批' },
    { value: 'reject', labelZh: '拒绝' },
    { value: 'post', labelZh: '过账' },
    { value: 'export', labelZh: '导出' },
    { value: 'sync', labelZh: '同步' },
  ]

  const userOptions = ['张明', '李华', '王芳', '系统']

  const toggleAction = (value: string) => {
    setActionFilter((prev) => prev.includes(value) ? prev.filter((a) => a !== value) : [...prev, value])
  }

  const filteredData = useMemo(() => {
    let data = auditLogsData
    if (dateFrom) data = data.filter((log) => log.timestamp >= dateFrom)
    if (dateTo) data = data.filter((log) => log.timestamp <= dateTo + ' 23:59:59')
    if (userFilter) {
      const kw = userFilter.toLowerCase()
      data = data.filter((log) => log.userZh.includes(kw) || log.userEn.toLowerCase().includes(kw))
    }
    if (actionFilter.length > 0) data = data.filter((log) => actionFilter.includes(log.actionType))
    if (invoiceNoFilter.trim()) data = data.filter((log) => log.objectId.includes(invoiceNoFilter.trim()))
    return data
  }, [auditLogsData, dateFrom, dateTo, userFilter, actionFilter, invoiceNoFilter])

  const handleReset = () => {
    setDateFrom('')
    setDateTo('')
    setUserFilter('')
    setActionFilter([])
    setInvoiceNoFilter('')
  }

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="bg-white rounded-xl shadow-sm border border-border-light flex-1 flex flex-col overflow-hidden">
        <div className="flex flex-wrap items-end gap-3 px-5 py-3 border-b border-border-light">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">时间范围</label>
            <div className="flex items-center gap-1">
              <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-32" />
              <span className="text-text-muted text-xs">~</span>
              <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-32" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">用户</label>
            <select value={userFilter} onChange={(e) => setUserFilter(e.target.value)} className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-28">
              <option value="">全部</option>
              {userOptions.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">操作类型</label>
            <div className="flex flex-wrap items-center gap-2">
              {actionOptions.map((opt) => (
                <label key={opt.value} className="flex items-center gap-1 text-[10px] text-text-secondary cursor-pointer">
                  <input type="checkbox" checked={actionFilter.includes(opt.value)} onChange={() => toggleAction(opt.value)} className="rounded border-gray-300" />
                  {opt.labelZh}
                </label>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-text-muted">发票号</label>
            <input value={invoiceNoFilter} onChange={(e) => setInvoiceNoFilter(e.target.value)} placeholder="精确匹配" className="h-9 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary w-36" />
          </div>
          <button onClick={handleReset} className="h-9 px-4 flex items-center gap-1.5 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50">
            <RotateCcw size={14} />
            重置
          </button>
          <button className="h-9 px-4 flex items-center gap-1.5 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 ml-auto">
            <Download size={14} />
            导出
          </button>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light bg-gray-50/50">
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">时间</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">用户</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">操作类型</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">对象类型</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">对象ID</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">操作详情</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">IP地址</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((log, idx) => (
                <tr key={idx} className="border-b border-border-light hover:bg-gray-50">
                  <td className="px-4 py-2.5 text-text-secondary text-center text-xs whitespace-nowrap">{log.timestamp}</td>
                  <td className="px-4 py-2.5 text-text-primary text-center text-xs">{log.userZh}</td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={cn('inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap', auditActionStyleMap[log.actionType] || 'bg-gray-100 text-gray-500')}>{log.actionTypeLabelZh}</span>
                  </td>
                  <td className="px-4 py-2.5 text-text-secondary text-center text-xs">{log.objectTypeLabelZh}</td>
                  <td className="px-4 py-2.5 text-primary font-medium text-center text-xs">{log.objectId}</td>
                  <td className="px-4 py-2.5 text-text-secondary text-xs max-w-[240px] truncate" title={log.detail}>{log.detail}</td>
                  <td className="px-4 py-2.5 text-text-muted text-center text-xs font-mono">{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-border-light flex-shrink-0">
          <span className="text-xs text-text-muted">共 {filteredData.length} 条</span>
        </div>
      </div>
    </div>
  )
}
