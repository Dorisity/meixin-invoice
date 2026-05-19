import { useState, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { DataSource } from '@/types'
import { Plus, Pencil, Trash2, Plug, X, Check } from 'lucide-react'

const typeOptions = [
  { value: 'email', labelZh: '邮箱' },
  { value: 'sharepoint', labelZh: 'SharePoint' },
  { value: 'network_drive', labelZh: '网络驱动器' },
  { value: 'api', labelZh: 'API' },
]
const marketOptions = [
  { value: 'sg', labelZh: '新加坡' },
  { value: 'th', labelZh: '泰国' },
  { value: 'vn', labelZh: '越南' },
  { value: 'kh', labelZh: '柬埔寨' },
  { value: 'la', labelZh: '老挝' },
]
const frequencyOptions = [
  { value: '5', labelZh: '每5分钟' },
  { value: '10', labelZh: '每10分钟' },
  { value: '15', labelZh: '每15分钟' },
  { value: '30', labelZh: '每30分钟' },
]

export function DataSourceTab() {
  const [sources, setSources] = useState<DataSource[]>([])

  useEffect(() => { api.settings.getDataSources().then(setSources) }, [])
  const [showModal, setShowModal] = useState(false)
  const [editingSource, setEditingSource] = useState<DataSource | null>(null)
  const [testingId, setTestingId] = useState<string | null>(null)
  const [testResult, setTestResult] = useState<Record<string, 'success' | 'fail'>>({})
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)
  const [form, setForm] = useState({ nameZh: '', nameEn: '', type: 'email' as DataSource['type'], path: '', market: 'sg', frequency: '5' })

  const typeStyleMap: Record<string, string> = { email: 'bg-blue-50 text-blue-600', sharepoint: 'bg-purple-50 text-purple-600', network_drive: 'bg-orange-50 text-orange-600', api: 'bg-teal-50 text-teal-600' }

  const openAddModal = () => {
    setEditingSource(null)
    setForm({ nameZh: '', nameEn: '', type: 'email', path: '', market: 'sg', frequency: '5' })
    setShowModal(true)
  }

  const openEditModal = (source: DataSource) => {
    setEditingSource(source)
    setForm({ nameZh: source.nameZh, nameEn: source.nameEn, type: source.type, path: source.path, market: source.market, frequency: source.frequency })
    setShowModal(true)
  }

  const handleSave = () => {
    const typeOpt = typeOptions.find(t => t.value === form.type)!
    const marketOpt = marketOptions.find(m => m.value === form.market)!
    const freqOpt = frequencyOptions.find(f => f.value === form.frequency)!
    if (editingSource) {
      setSources(prev => prev.map(s => s.id === editingSource.id ? { ...s, nameZh: form.nameZh, nameEn: form.nameEn, type: form.type, typeLabelZh: typeOpt.labelZh, typeLabelEn: typeOpt.labelZh, path: form.path, market: form.market, marketLabelZh: marketOpt.labelZh, marketLabelEn: marketOpt.labelZh, frequency: form.frequency, frequencyLabelZh: freqOpt.labelZh, frequencyLabelEn: freqOpt.labelZh } : s))
    } else {
      const newSource: DataSource = { id: `ds-${Date.now()}`, nameZh: form.nameZh, nameEn: form.nameEn, type: form.type, typeLabelZh: typeOpt.labelZh, typeLabelEn: typeOpt.labelZh, path: form.path, market: form.market, marketLabelZh: marketOpt.labelZh, marketLabelEn: marketOpt.labelZh, frequency: form.frequency, frequencyLabelZh: freqOpt.labelZh, frequencyLabelEn: freqOpt.labelZh, status: 'active', statusLabelZh: '启用', statusLabelEn: 'Active' }
      setSources(prev => [...prev, newSource])
    }
    setShowModal(false)
  }

  const handleTest = (id: string) => {
    setTestingId(id)
    setTimeout(() => { setTestResult(prev => ({ ...prev, [id]: Math.random() > 0.3 ? 'success' : 'fail' })); setTestingId(null) }, 1500)
  }

  const handleToggleStatus = (id: string) => {
    setSources(prev => prev.map(s => s.id === id ? { ...s, status: s.status === 'active' ? 'inactive' : 'active', statusLabelZh: s.status === 'active' ? '禁用' : '启用', statusLabelEn: s.status === 'active' ? 'Inactive' : 'Active' } : s))
  }

  const handleDelete = (id: string) => { setSources(prev => prev.filter(s => s.id !== id)); setDeleteConfirmId(null) }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-end">
        <button onClick={openAddModal} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark">
          <Plus className="w-4 h-4" />新增数据源
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-text-muted">
                <th className="text-left px-4 py-3 font-medium">名称</th>
                <th className="text-left px-4 py-3 font-medium">类型</th>
                <th className="text-left px-4 py-3 font-medium">路径/地址</th>
                <th className="text-left px-4 py-3 font-medium">市场</th>
                <th className="text-left px-4 py-3 font-medium">抓取频率</th>
                <th className="text-left px-4 py-3 font-medium">状态</th>
                <th className="text-left px-4 py-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {sources.map(source => (
                <tr key={source.id} className="border-t border-border-light hover:bg-gray-50">
                  <td className="px-4 py-3"><div className="text-text-primary">{source.nameZh}</div></td>
                  <td className="px-4 py-3"><span className={cn('text-xs px-2 py-0.5 rounded', typeStyleMap[source.type])}>{source.typeLabelZh}</span></td>
                  <td className="px-4 py-3 font-mono text-xs text-text-secondary max-w-[200px] truncate" title={source.path}>{source.path}</td>
                  <td className="px-4 py-3 text-xs">{source.marketLabelZh}</td>
                  <td className="px-4 py-3 text-xs text-text-secondary">{source.frequencyLabelZh}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleToggleStatus(source.id)} className={cn('text-xs px-2 py-0.5 rounded cursor-pointer', source.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600')}>
                      {source.statusLabelZh}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => openEditModal(source)} className="flex items-center gap-1 text-primary hover:bg-red-50 px-2 py-1 rounded text-xs"><Pencil className="w-3 h-3" />编辑</button>
                      <button onClick={() => handleTest(source.id)} disabled={testingId === source.id} className="flex items-center gap-1 text-blue-600 hover:bg-blue-50 px-2 py-1 rounded text-xs disabled:opacity-50">
                        <Plug className={cn('w-3 h-3', testingId === source.id && 'animate-pulse')} />{testingId === source.id ? '测试中...' : '测试'}
                      </button>
                      {testResult[source.id] && <span className={cn('text-xs', testResult[source.id] === 'success' ? 'text-green-600' : 'text-red-600')}>{testResult[source.id] === 'success' ? '✓ 成功' : '✗ 失败'}</span>}
                      <button onClick={() => setDeleteConfirmId(source.id)} className="flex items-center gap-1 text-red-500 hover:bg-red-50 px-2 py-1 rounded text-xs"><Trash2 className="w-3 h-3" />删除</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border-light"><span className="text-xs text-text-muted">共 {sources.length} 条</span></div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-xl shadow-xl w-[560px]" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-border-light">
              <h3 className="font-semibold text-text-primary">{editingSource ? '编辑数据源' : '新增数据源'}</h3>
              <button onClick={() => setShowModal(false)} className="text-text-muted hover:text-text-primary"><X className="w-5 h-5" /></button>
            </div>
            <div className="px-5 py-4 space-y-4">
              <div><label className="block text-sm text-text-secondary mb-1">名称(中文)</label><input type="text" value={form.nameZh} onChange={e => setForm(prev => ({ ...prev, nameZh: e.target.value }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary" /></div>
              <div><label className="block text-sm text-text-secondary mb-1">名称(英文)</label><input type="text" value={form.nameEn} onChange={e => setForm(prev => ({ ...prev, nameEn: e.target.value }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm text-text-secondary mb-1">类型</label><select value={form.type} onChange={e => setForm(prev => ({ ...prev, type: e.target.value as DataSource['type'] }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary">{typeOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.labelZh}</option>)}</select></div>
                <div><label className="block text-sm text-text-secondary mb-1">市场</label><select value={form.market} onChange={e => setForm(prev => ({ ...prev, market: e.target.value }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary">{marketOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.labelZh}</option>)}</select></div>
              </div>
              <div><label className="block text-sm text-text-secondary mb-1">路径/地址</label><input type="text" value={form.path} onChange={e => setForm(prev => ({ ...prev, path: e.target.value }))} placeholder="例：\\\\server\\path" className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary" /></div>
              <div><label className="block text-sm text-text-secondary mb-1">抓取频率</label><select value={form.frequency} onChange={e => setForm(prev => ({ ...prev, frequency: e.target.value }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary">{frequencyOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.labelZh}</option>)}</select></div>
            </div>
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-border-light">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50">取消</button>
              <button onClick={handleSave} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark"><Check className="w-4 h-4" />保存</button>
            </div>
          </div>
        </div>
      )}

      {deleteConfirmId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setDeleteConfirmId(null)}>
          <div className="bg-white rounded-xl shadow-xl w-[400px]" onClick={e => e.stopPropagation()}>
            <div className="p-5">
              <h3 className="font-semibold text-text-primary mb-2">确认删除</h3>
              <p className="text-sm text-text-secondary">确定要删除此数据源吗？此操作不可撤销。</p>
            </div>
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-border-light">
              <button onClick={() => setDeleteConfirmId(null)} className="px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50">取消</button>
              <button onClick={() => handleDelete(deleteConfirmId)} className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">确认删除</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
