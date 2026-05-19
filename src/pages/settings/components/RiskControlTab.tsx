import { useState, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { RiskControlConfig } from '@/types'

const riskControlDefaults: RiskControlConfig = {
  autoPostThreshold: 10000,
  highRiskApprovalThreshold: 50000,
  creditNoteThreshold: 5000,
  confidenceThreshold: 90,
  sampleAuditRate: 5,
}
import { Save, RotateCcw, ShieldAlert, AlertTriangle, CheckCircle } from 'lucide-react'

export function RiskControlTab() {
  const [config, setConfig] = useState<RiskControlConfig>({ ...riskControlDefaults })
  const [saved, setSaved] = useState(false)
  const [showResetConfirm, setShowResetConfirm] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleReset = () => {
    setConfig({ ...riskControlDefaults })
    setShowResetConfirm(false)
    setSaved(false)
  }

  const riskLevel = (threshold: number) => {
    if (threshold >= 50000) return { level: '高风险', icon: AlertTriangle, color: 'text-red-600' }
    if (threshold >= 10000) return { level: '中风险', icon: ShieldAlert, color: 'text-amber-600' }
    return { level: '低风险', icon: CheckCircle, color: 'text-green-600' }
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-3">
          <button onClick={() => setShowResetConfirm(true)} className="flex items-center gap-1.5 px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50">
            <RotateCcw className="w-4 h-4" />
            恢复默认
          </button>
          <button onClick={handleSave} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark">
            <Save className="w-4 h-4" />
            {saved ? '已保存' : '保存'}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-green-600" />
            </div>
            <h3 className="text-sm font-semibold text-text-primary">自动过账设置</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-2">自动过账阈值</label>
              <input
                type="number"
                value={config.autoPostThreshold}
                onChange={e => setConfig(prev => ({ ...prev, autoPostThreshold: Number(e.target.value) }))}
                className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <p className="text-xs text-text-muted mt-1">完全匹配且金额≤此值时自动过账</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                {(() => {
                  const r = riskLevel(config.autoPostThreshold)
                  const Icon = r.icon
                  return <Icon className={cn('w-4 h-4', r.color)} />
                })()}
                <span className={cn('text-sm font-medium', riskLevel(config.autoPostThreshold).color)}>
                  {riskLevel(config.autoPostThreshold).level}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-red-600" />
            </div>
            <h3 className="text-sm font-semibold text-text-primary">审批流设置</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-text-secondary mb-2">高风险审批阈值</label>
              <input type="number" value={config.highRiskApprovalThreshold} onChange={e => setConfig(prev => ({ ...prev, highRiskApprovalThreshold: Number(e.target.value) }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
              <p className="text-xs text-text-muted mt-1">金额≥此值时触发额外审批节点</p>
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-2">贷项通知单阈值</label>
              <input type="number" value={config.creditNoteThreshold} onChange={e => setConfig(prev => ({ ...prev, creditNoteThreshold: Number(e.target.value) }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
              <p className="text-xs text-text-muted mt-1">贷项通知单金额≥此值时触发审批</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4 text-blue-600" />
            </div>
            <h3 className="text-sm font-semibold text-text-primary">AI置信度设置</h3>
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-2">置信度阈值</label>
            <input type="number" value={config.confidenceThreshold} onChange={e => setConfig(prev => ({ ...prev, confidenceThreshold: Number(e.target.value) }))} className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
            <p className="text-xs text-text-muted mt-1">低于此值时强制人工核验</p>
            <div className="mt-3 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between text-xs">
                <span className="text-blue-700">≥{config.confidenceThreshold}%: 自动处理</span>
                <span className="text-blue-700">&lt;{config.confidenceThreshold}%: 人工核验</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
            </div>
            <h3 className="text-sm font-semibold text-text-primary">抽样审核设置</h3>
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-2">抽样审核比例</label>
            <input type="range" min={0} max={100} value={config.sampleAuditRate} onChange={e => setConfig(prev => ({ ...prev, sampleAuditRate: Number(e.target.value) }))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary" />
            <p className="text-xs text-text-muted mt-1">低风险发票按此比例随机抽审</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { rate: 0, label: '不抽审' },
                { rate: 10, label: '标准' },
                { rate: 30, label: '严格' },
              ].map(opt => (
                <button
                  key={opt.rate}
                  onClick={() => setConfig(prev => ({ ...prev, samplingRate: opt.rate }))}
                  className={cn('px-3 py-2 rounded-lg text-xs border transition-colors', config.samplingRate === opt.rate ? 'border-primary bg-primary/5 text-primary' : 'border-border-light text-text-secondary hover:bg-gray-50')}
                >
                  {opt.label} ({opt.rate}%)
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showResetConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setShowResetConfirm(false)}>
          <div className="bg-white rounded-xl shadow-xl w-[400px]" onClick={e => e.stopPropagation()}>
            <div className="p-5">
              <h3 className="font-semibold text-text-primary mb-2">确认恢复默认</h3>
              <p className="text-sm text-text-secondary">确定要将所有风险控制设置恢复为建议默认值吗？</p>
            </div>
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-border-light">
              <button onClick={() => setShowResetConfirm(false)} className="px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50">取消</button>
              <button onClick={handleReset} className="px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark">确认恢复</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
