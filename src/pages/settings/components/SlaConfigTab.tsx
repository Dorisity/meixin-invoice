import { useState, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { SlaRule, SlaRecord } from '@/types'
import { Save, Plus, Pencil, Trash2, X, Check, Clock, Bell, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react'

const statusStyle: Record<string, string> = { within: 'bg-blue-50 text-blue-600', warning: 'bg-amber-50 text-amber-600', overdue: 'bg-red-50 text-red-600', completed: 'bg-green-50 text-green-600' }

export function SlaConfigTab() {
  const [rules, setRules] = useState<SlaRule[]>([])
  const [records, setRecords] = useState<SlaRecord[]>([])

  useEffect(() => {
    api.settings.getSla().then((res: any) => {
      setRules(res.rules || [])
      setRecords(res.records || [])
    })
  }, [])
  const [saved, setSaved] = useState(false)
  const [editingRule, setEditingRule] = useState<SlaRule | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [form, setForm] = useState({ exceptionTypeZh: '', exceptionTypeEn: '', targetHours: 24, warningHours: 4, reminderMethod: 'both' as SlaRule['reminderMethod'], escalationEnabled: false, escalationTargetZh: '', escalationTargetEn: '' })

  const stats = {
    total: records.length,
    within: records.filter(r => r.status === 'within').length,
    warning: records.filter(r => r.status === 'warning').length,
    overdue: records.filter(r => r.status === 'overdue').length,
    completed: records.filter(r => r.status === 'completed').length,
    complianceRate: records.length > 0 ? Math.round((records.filter(r => r.status === 'completed' || r.status === 'within').length / records.length) * 100) : 0,
  }

  const handleToggle = (id: string) => { setRules(prev => prev.map(r => (r.id === id ? { ...r, enabled: !r.enabled } : r))); setSaved(false) }

  const handleAdd = () => {
    setForm({ exceptionTypeZh: '', exceptionTypeEn: '', targetHours: 24, warningHours: 4, reminderMethod: 'both', escalationEnabled: false, escalationTargetZh: '', escalationTargetEn: '' })
    setShowAddModal(true)
  }

  const handleEdit = (rule: SlaRule) => {
    setEditingRule(rule)
    setForm({ exceptionTypeZh: rule.exceptionTypeZh, exceptionTypeEn: rule.exceptionTypeEn, targetHours: rule.targetHours, warningHours: rule.warningHours, reminderMethod: rule.reminderMethod, escalationEnabled: rule.escalationEnabled, escalationTargetZh: rule.escalationTargetZh, escalationTargetEn: rule.escalationTargetEn })
  }

  const handleSave = () => {
    const methodLabels: Record<string, { zh: string; en: string }> = { email: { zh: '邮件', en: 'Email' }, notification: { zh: '站内通知', en: 'Notification' }, both: { zh: '站内+邮件', en: 'Notification+Email' } }
    const ml = methodLabels[form.reminderMethod]
    if (editingRule) {
      setRules(prev => prev.map(r => r.id === editingRule.id ? { ...r, exceptionTypeZh: form.exceptionTypeZh, exceptionTypeEn: form.exceptionTypeEn, targetHours: form.targetHours, warningHours: form.warningHours, reminderMethod: form.reminderMethod, reminderMethodLabelZh: ml.zh, reminderMethodLabelEn: ml.en, escalationEnabled: form.escalationEnabled, escalationTargetZh: form.escalationTargetZh, escalationTargetEn: form.escalationTargetEn } : r))
    } else {
      const newRule: SlaRule = { id: `sla-${Date.now()}`, exceptionTypeZh: form.exceptionTypeZh, exceptionTypeEn: form.exceptionTypeEn, targetHours: form.targetHours, warningHours: form.warningHours, reminderMethod: form.reminderMethod, reminderMethodLabelZh: ml.zh, reminderMethodLabelEn: ml.en, escalationEnabled: form.escalationEnabled, escalationTargetZh: form.escalationTargetZh, escalationTargetEn: form.escalationTargetEn, enabled: true }
      setRules(prev => [...prev, newRule])
    }
    setEditingRule(null); setShowAddModal(false); setSaved(false)
  }

  const handleDelete = (id: string) => { setRules(prev => prev.filter(r => r.id !== id)); setSaved(false) }
  const handleSaveAll = () => { setSaved(true); setTimeout(() => setSaved(false), 2000) }
  const modalOpen = showAddModal || editingRule !== null

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-3">
          <button onClick={handleAdd} className="flex items-center gap-1.5 px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50"><Plus className="w-4 h-4" />新增规则</button>
          <button onClick={handleSaveAll} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark"><Save className="w-4 h-4" />{saved ? '已保存' : '保存'}</button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3">
        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4"><div className="flex items-center gap-2"><Clock className="w-4 h-4 text-blue-500" /><span className="text-xs text-text-muted">处理中</span></div><div className="text-xl font-bold text-text-primary mt-1">{stats.within}</div></div>
        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4"><div className="flex items-center gap-2"><Bell className="w-4 h-4 text-amber-500" /><span className="text-xs text-text-muted">即将超时</span></div><div className="text-xl font-bold text-text-primary mt-1">{stats.warning}</div></div>
        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4"><div className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-red-500" /><span className="text-xs text-text-muted">已超时</span></div><div className="text-xl font-bold text-text-primary mt-1">{stats.overdue}</div></div>
        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4"><div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /><span className="text-xs text-text-muted">已完成</span></div><div className="text-xl font-bold text-text-primary mt-1">{stats.completed}</div></div>
        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4"><div className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-primary" /><span className="text-xs text-text-muted">SLA达标率</span></div><div className="text-xl font-bold text-primary mt-1">{stats.complianceRate}%</div></div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light">
        <div className="px-5 py-3 border-b border-border-light"><span className="text-sm font-medium text-text-primary">SLA规则列表</span></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-text-muted">
                <th className="text-left px-4 py-3 font-medium">异常类型</th>
                <th className="text-left px-4 py-3 font-medium">处理时限</th>
                <th className="text-left px-4 py-3 font-medium">提前提醒</th>
                <th className="text-left px-4 py-3 font-medium">提醒方式</th>
                <th className="text-left px-4 py-3 font-medium">超时升级</th>
                <th className="text-left px-4 py-3 font-medium">升级目标</th>
                <th className="text-left px-4 py-3 font-medium">启用</th>
                <th className="text-left px-4 py-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {rules.map(rule => (
                <tr key={rule.id} className="border-t border-border-light hover:bg-gray-50">
                  <td className="px-4 py-3 text-text-primary">{rule.exceptionTypeZh}</td>
                  <td className="px-4 py-3 text-text-secondary">{rule.targetHours}h</td>
                  <td className="px-4 py-3"><span className="text-xs text-text-secondary">提前{rule.warningHours}h</span></td>
                  <td className="px-4 py-3 text-xs text-text-secondary">{rule.reminderMethodLabelZh}</td>
                  <td className="px-4 py-3"><span className={cn('text-xs px-2 py-0.5 rounded', rule.escalationEnabled ? 'bg-amber-50 text-amber-600' : 'bg-gray-100 text-gray-400')}>{rule.escalationEnabled ? '是' : '否'}</span></td>
                  <td className="px-4 py-3 text-xs text-text-secondary">{rule.escalationTargetZh || '-'}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleToggle(rule.id)} className={cn('w-12 h-6 rounded-full relative transition-colors', rule.enabled ? 'bg-primary' : 'bg-gray-300')}>
                      <div className={cn('absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform', rule.enabled ? 'translate-x-6' : 'translate-x-0.5')} />
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleEdit(rule)} className="flex items-center gap-1 text-primary hover:bg-red-50 px-2 py-1 rounded text-xs"><Pencil className="w-3 h-3" />编辑</button>
                      <button onClick={() => handleDelete(rule.id)} className="flex items-center gap-1 text-red-500 hover:bg-red-50 px-2 py-1 rounded text-xs"><Trash2 className="w-3 h-3" />删除</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light">
        <div className="px-5 py-3 border-b border-border-light"><span className="text-sm font-medium text-text-primary">SLA执行记录</span></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-text-muted">
                <th className="text-left px-4 py-3 font-medium">发票号</th>
                <th className="text-left px-4 py-3 font-medium">异常类型</th>
                <th className="text-left px-4 py-3 font-medium">处理人</th>
                <th className="text-left px-4 py-3 font-medium">接收时间</th>
                <th className="text-left px-4 py-3 font-medium">截止时间</th>
                <th className="text-left px-4 py-3 font-medium">完成时间</th>
                <th className="text-left px-4 py-3 font-medium">状态</th>
              </tr>
            </thead>
            <tbody>
              {records.map(record => (
                <tr key={record.id} className="border-t border-border-light hover:bg-gray-50">
                  <td className="px-4 py-3 text-xs font-mono text-text-secondary">{record.invoiceNo}</td>
                  <td className="px-4 py-3 text-text-primary">{record.exceptionTypeZh}</td>
                  <td className="px-4 py-3 text-text-secondary">{record.handlerZh}</td>
                  <td className="px-4 py-3 text-xs text-text-secondary">{record.receivedAt}</td>
                  <td className="px-4 py-3 text-xs text-text-secondary">{record.deadline}</td>
                  <td className="px-4 py-3 text-xs text-text-secondary">{record.completedAt || '-'}</td>
                  <td className="px-4 py-3"><span className={cn('text-xs px-2 py-0.5 rounded font-medium', statusStyle[record.status])}>{record.statusLabelZh}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => { setShowAddModal(false); setEditingRule(null) }}>
          <div className="bg-white rounded-xl shadow-xl w-[520px]" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-border-light">
              <h3 className="font-semibold text-text-primary">{editingRule ? '编辑SLA规则' : '新增SLA规则'}</h3>
              <button onClick={() => { setShowAddModal(false); setEditingRule(null) }} className="text-text-muted hover:text-text-primary"><X className="w-5 h-5" /></button>
            </div>
            <div className="px-5 py-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm text-text-secondary mb-1">异常类型(中文)</label><input type="text" value={form.exceptionTypeZh} onChange={e => setForm(prev => ({ ...prev, exceptionTypeZh: e.target.value }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary" /></div>
                <div><label className="block text-sm text-text-secondary mb-1">异常类型(英文)</label><input type="text" value={form.exceptionTypeEn} onChange={e => setForm(prev => ({ ...prev, exceptionTypeEn: e.target.value }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm text-text-secondary mb-1">处理时限(小时)</label><input type="number" value={form.targetHours} onChange={e => setForm(prev => ({ ...prev, targetHours: Number(e.target.value) }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary" /></div>
                <div><label className="block text-sm text-text-secondary mb-1">提前提醒(小时)</label><input type="number" value={form.warningHours} onChange={e => setForm(prev => ({ ...prev, warningHours: Number(e.target.value) }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary" /></div>
              </div>
              <div><label className="block text-sm text-text-secondary mb-1">提醒方式</label><select value={form.reminderMethod} onChange={e => setForm(prev => ({ ...prev, reminderMethod: e.target.value as SlaRule['reminderMethod'] }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"><option value="notification">站内通知</option><option value="email">邮件</option><option value="both">站内+邮件</option></select></div>
              <div><label className="flex items-center gap-2 text-sm text-text-secondary"><input type="checkbox" checked={form.escalationEnabled} onChange={e => setForm(prev => ({ ...prev, escalationEnabled: e.target.checked }))} className="accent-primary" />启用超时升级</label></div>
              {form.escalationEnabled && (
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-sm text-text-secondary mb-1">升级目标(中文)</label><input type="text" value={form.escalationTargetZh} onChange={e => setForm(prev => ({ ...prev, escalationTargetZh: e.target.value }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary" /></div>
                  <div><label className="block text-sm text-text-secondary mb-1">升级目标(英文)</label><input type="text" value={form.escalationTargetEn} onChange={e => setForm(prev => ({ ...prev, escalationTargetEn: e.target.value }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary" /></div>
                </div>
              )}
            </div>
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-border-light">
              <button onClick={() => { setShowAddModal(false); setEditingRule(null) }} className="px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50">取消</button>
              <button onClick={handleSave} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark"><Check className="w-4 h-4" />保存</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
