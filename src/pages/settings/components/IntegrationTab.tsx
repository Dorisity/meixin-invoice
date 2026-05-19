import { useState, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { IntegrationService, FailedQueueItem } from '@/types'
import { RefreshCw, RotateCcw, AlertTriangle, CheckCircle, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react'

export function IntegrationTab() {
  const [services, setServices] = useState<IntegrationService[]>([])
  const [failedItems, setFailedItems] = useState<FailedQueueItem[]>([])

  useEffect(() => {
    api.settings.getIntegrations().then(setServices)
    api.settings.getFailedQueue().then(setFailedItems)
  }, [])
  const [refreshing, setRefreshing] = useState(false)
  const [retryingIds, setRetryingIds] = useState<Set<string>>(new Set())
  const [expandedRow, setExpandedRow] = useState<string | null>(null)

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1500)
  }

  const handleRetry = (id: string) => {
    setRetryingIds(prev => new Set(prev).add(id))
    setTimeout(() => {
      setFailedItems(prev => prev.filter(item => item.id !== id))
      setRetryingIds(prev => { const next = new Set(prev); next.delete(id); return next })
    }, 2000)
  }

  const statusIcon = (status: IntegrationService['status']) => {
    switch (status) {
      case 'normal': return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'degraded': return <AlertCircle className="w-5 h-5 text-yellow-500" />
      case 'error': return <AlertTriangle className="w-5 h-5 text-red-500" />
    }
  }

  const statusBorder = (status: IntegrationService['status']) => {
    switch (status) {
      case 'normal': return 'border-green-200'
      case 'degraded': return 'border-yellow-200'
      case 'error': return 'border-red-300 ring-1 ring-red-200'
    }
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-end">
        <button onClick={handleRefresh} disabled={refreshing} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark disabled:opacity-50">
          <RefreshCw className={cn('w-4 h-4', refreshing && 'animate-spin')} />
          {refreshing ? '刷新中...' : '刷新'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map(service => (
          <div key={service.id} className={cn('bg-white rounded-xl shadow-sm border p-4 space-y-3', statusBorder(service.status))}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {statusIcon(service.status)}
                <span className="font-medium text-sm text-text-primary">{service.serviceNameZh}</span>
              </div>
              <span className={cn('text-xs px-2 py-0.5 rounded', service.status === 'normal' ? 'bg-green-50 text-green-600' : service.status === 'degraded' ? 'bg-yellow-50 text-yellow-600' : 'bg-red-50 text-red-600')}>
                {service.statusLabelZh}
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-muted">成功率</span>
                <span className="text-xs font-medium text-text-secondary">{service.successRate}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div className={cn('h-1.5 rounded-full', service.successRate >= 95 ? 'bg-green-500' : service.successRate >= 80 ? 'bg-yellow-500' : 'bg-red-500')} style={{ width: `${service.successRate}%` }} />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-muted">响应时间</span>
              <span className="text-xs text-text-secondary">{service.avgResponseTime}ms</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-muted">失败次数</span>
              <span className="text-xs text-text-secondary">{service.failCount}</span>
            </div>
          </div>
        ))}
      </div>

      {services.some(s => s.status === 'error') && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
          <div>
            <div className="font-medium text-sm text-red-700">服务异常告警</div>
            <div className="text-xs text-red-600 mt-1">
              {services.filter(s => s.status === 'error').map(s => s.serviceNameZh).join('、')} 服务当前异常，请及时处理。
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-border-light">
        <div className="px-5 py-4 border-b border-border-light flex items-center justify-between">
          <h3 className="text-sm font-semibold text-text-primary">失败队列</h3>
          <span className="text-xs text-text-muted">{failedItems.length} 条待处理</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-text-muted">
                <th className="text-left px-4 py-3 font-medium">发票号</th>
                <th className="text-left px-4 py-3 font-medium">失败时间</th>
                <th className="text-left px-4 py-3 font-medium">错误码</th>
                <th className="text-left px-4 py-3 font-medium">错误信息</th>
                <th className="text-left px-4 py-3 font-medium">重试次数</th>
                <th className="text-left px-4 py-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {failedItems.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-text-muted text-sm">暂无失败记录</td></tr>
              ) : (
                failedItems.map(item => (
                  <tr key={item.id} className="border-t border-border-light hover:bg-gray-50">
                    <td className="px-4 py-3 text-xs font-mono text-text-secondary">{item.invoiceNo}</td>
                    <td className="px-4 py-3 text-xs text-text-secondary">{item.failedAt}</td>
                    <td className="px-4 py-3 text-xs font-mono text-text-secondary">{item.errorCode}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <div className="text-xs text-text-secondary max-w-[200px] truncate" title={item.errorMessageZh}>{item.errorMessageZh}</div>
                        <button onClick={() => setExpandedRow(expandedRow === item.id ? null : item.id)} className="text-text-muted hover:text-text-primary">
                          {expandedRow === item.id ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>
                      </div>
                      {expandedRow === item.id && (
                        <div className="mt-2 p-2 bg-gray-50 rounded text-xs text-text-muted space-y-1">
                          <div>{item.errorMessageZh}</div>
                          <div className="text-gray-400">{item.errorMessageEn}</div>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-text-secondary">{item.retryCount}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => handleRetry(item.id)} disabled={retryingIds.has(item.id)} className="flex items-center gap-1 text-primary hover:bg-red-50 px-2 py-1 rounded text-xs disabled:opacity-50">
                        <RotateCcw className={cn('w-3 h-3', retryingIds.has(item.id) && 'animate-spin')} />
                        {retryingIds.has(item.id) ? '重试中...' : '重试'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
