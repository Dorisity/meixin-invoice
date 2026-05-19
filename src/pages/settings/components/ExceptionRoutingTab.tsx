import { useState, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { ExceptionRoute } from '@/types'
import { Plus, Save, Trash2, Pencil, X, Check } from 'lucide-react'

export function ExceptionRoutingTab() {
  const [routes, setRoutes] = useState<ExceptionRoute[]>([])

  useEffect(() => { api.settings.getExceptionRoutes().then(setRoutes) }, [])
  const [saved, setSaved] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState({ exceptionTypeZh: '', exceptionTypeEn: '', targetQueueZh: '', targetQueueEn: '', requiresApproval: false })

  const handleToggle = (id: string) => {
    setRoutes(prev => prev.map(r => (r.id === id ? { ...r, enabled: !r.enabled } : r)))
    setSaved(false)
  }

  const handleAdd = () => {
    const newRoute: ExceptionRoute = {
      id: `er-${Date.now()}`,
      exceptionTypeZh: '新异常类型',
      exceptionTypeEn: 'New Exception Type',
      targetQueueZh: '待分配',
      targetQueueEn: 'Unassigned',
      requiresApproval: false,
      enabled: true,
    }
    setRoutes(prev => [...prev, newRoute])
    setSaved(false)
  }

  const handleEdit = (route: ExceptionRoute) => {
    setEditingId(route.id)
    setEditForm({
      exceptionTypeZh: route.exceptionTypeZh,
      exceptionTypeEn: route.exceptionTypeEn,
      targetQueueZh: route.targetQueueZh,
      targetQueueEn: route.targetQueueEn,
      requiresApproval: route.requiresApproval,
    })
  }

  const handleSaveEdit = (id: string) => {
    setRoutes(prev =>
      prev.map(r => (r.id === id ? { ...r, ...editForm } : r))
    )
    setEditingId(null)
    setSaved(false)
  }

  const handleDelete = (id: string) => {
    setRoutes(prev => prev.filter(r => r.id !== id))
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-3">
          <button
            onClick={handleAdd}
            className="flex items-center gap-1.5 px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50"
          >
            <Plus className="w-4 h-4" />
            新增规则
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark"
          >
            <Save className="w-4 h-4" />
            {saved ? '已保存' : '保存'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-text-muted">
                <th className="text-left px-4 py-3 font-medium">异常类型</th>
                <th className="text-left px-4 py-3 font-medium">目标队列</th>
                <th className="text-left px-4 py-3 font-medium">需要审批</th>
                <th className="text-left px-4 py-3 font-medium">启用</th>
                <th className="text-left px-4 py-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {routes.map(route => (
                <tr key={route.id} className="border-t border-border-light hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {editingId === route.id ? (
                      <input
                        type="text"
                        value={editForm.exceptionTypeZh}
                        onChange={e => setEditForm(prev => ({ ...prev, exceptionTypeZh: e.target.value }))}
                        className="px-2 py-1 border border-primary rounded text-sm focus:outline-none w-full"
                      />
                    ) : (
                      <span className="text-text-primary">{route.exceptionTypeZh}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {editingId === route.id ? (
                      <input
                        type="text"
                        value={editForm.targetQueueZh}
                        onChange={e => setEditForm(prev => ({ ...prev, targetQueueZh: e.target.value }))}
                        className="px-2 py-1 border border-primary rounded text-sm focus:outline-none w-full"
                      />
                    ) : (
                      <span className="text-text-primary">{route.targetQueueZh}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {editingId === route.id ? (
                      <label className="flex items-center gap-1 text-xs">
                        <input
                          type="checkbox"
                          checked={editForm.requiresApproval}
                          onChange={e => setEditForm(prev => ({ ...prev, requiresApproval: e.target.checked }))}
                        />
                        需要
                      </label>
                    ) : (
                      <span className={cn('text-xs px-2 py-0.5 rounded', route.requiresApproval ? 'bg-amber-50 text-amber-600' : 'bg-gray-100 text-gray-400')}>
                        {route.requiresApproval ? '是' : '否'}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleToggle(route.id)} className={cn('w-12 h-6 rounded-full relative transition-colors', route.enabled ? 'bg-primary' : 'bg-gray-300')}>
                      <div className={cn('absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform', route.enabled ? 'translate-x-6' : 'translate-x-0.5')} />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    {editingId === route.id ? (
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleSaveEdit(route.id)} className="p-1 text-green-600 hover:bg-green-50 rounded">
                          <Check className="w-4 h-4" />
                        </button>
                        <button onClick={() => setEditingId(null)} className="p-1 text-red-500 hover:bg-red-50 rounded">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleEdit(route)}
                          className="flex items-center gap-1 text-primary hover:bg-red-50 px-2 py-1 rounded text-xs"
                        >
                          <Pencil className="w-3 h-3" />
                          编辑
                        </button>
                        <button
                          onClick={() => handleDelete(route.id)}
                          className="flex items-center gap-1 text-red-500 hover:bg-red-50 px-2 py-1 rounded text-xs"
                        >
                          <Trash2 className="w-3 h-3" />
                          删除
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border-light">
          <span className="text-xs text-text-muted">共 {routes.length} 条规则</span>
        </div>
      </div>
    </div>
  )
}
