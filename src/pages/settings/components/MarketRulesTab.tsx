import { useState, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { MarketRule } from '@/types'
import { Save, Plus } from 'lucide-react'

export function MarketRulesTab() {
  const [rules, setRules] = useState<MarketRule[]>([])

  useEffect(() => { api.settings.getMarketRules().then(setRules) }, [])
  const [selectedMarket, setSelectedMarket] = useState('sg')
  const [saved, setSaved] = useState(false)

  const currentRule = rules.find(r => r.market === selectedMarket) || rules[0]

  const handleFieldRequired = (field: string) => {
    setRules(prev =>
      prev.map(r =>
        r.market === selectedMarket
          ? { ...r, requiredFields: r.requiredFields.map(f => f.field === field ? { ...f, required: !f.required } : f) }
          : r
      )
    )
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const statusColors: Record<string, string> = {
    sg: 'bg-red-50 border-red-200',
    th: 'bg-blue-50 border-blue-200',
    vn: 'bg-yellow-50 border-yellow-200',
    kh: 'bg-green-50 border-green-200',
    la: 'bg-purple-50 border-purple-200',
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50">
            <Plus className="w-4 h-4" />
            新增市场
          </button>
          <button onClick={handleSave} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark">
            <Save className="w-4 h-4" />
            {saved ? '已保存' : '保存'}
          </button>
        </div>
      </div>

      <div className="flex gap-6">
        <div className="w-48 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-border-light overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-border-light">
              <span className="text-sm font-medium text-text-primary">市场</span>
            </div>
            {rules.map(rule => (
              <button
                key={rule.market}
                onClick={() => setSelectedMarket(rule.market)}
                className={cn(
                  'w-full text-left px-4 py-3 text-sm border-b border-border-light last:border-0 transition-colors',
                  selectedMarket === rule.market
                    ? 'bg-primary/5 text-primary font-medium border-l-4 border-l-primary'
                    : 'text-text-secondary hover:bg-gray-50 border-l-4 border-l-transparent'
                )}
              >
                <div>{rule.marketLabelZh}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 space-y-5">
          <div className={cn('bg-white rounded-xl shadow-sm border p-5', statusColors[selectedMarket] || 'border-border-light')}>
            <h3 className="text-sm font-semibold text-text-primary mb-4">
              {currentRule.marketLabelZh} - 基本配置
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-text-secondary mb-1">币种</label>
                <input type="text" value={currentRule.currency} readOnly className="w-full px-3 py-2 border border-border-light rounded-lg text-sm bg-gray-50" />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">税率</label>
                <input type="text" value={currentRule.defaultTaxRate} readOnly className="w-full px-3 py-2 border border-border-light rounded-lg text-sm bg-gray-50" />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">日期格式</label>
                <input type="text" value={currentRule.dateFormat} readOnly className="w-full px-3 py-2 border border-border-light rounded-lg text-sm bg-gray-50" />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">特殊要求</label>
                <input type="text" value={currentRule.specialRequirementZh || '无'} readOnly className="w-full px-3 py-2 border border-border-light rounded-lg text-sm bg-gray-50" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
            <h3 className="text-sm font-semibold text-text-primary mb-4">必填字段配置</h3>
            <div className="grid grid-cols-4 gap-4">
              {currentRule.requiredFields.map(field => (
                <button
                  key={field.field}
                  onClick={() => handleFieldRequired(field.field)}
                  className={cn(
                    'flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all',
                    field.required ? 'border-primary bg-primary/5 text-primary' : 'border-border-light bg-gray-50 text-text-muted'
                  )}
                >
                  <div className={cn('w-10 h-6 rounded-full relative transition-colors', field.required ? 'bg-primary' : 'bg-gray-300')}>
                    <div className={cn('absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform', field.required ? 'translate-x-4' : 'translate-x-0.5')} />
                  </div>
                  <div className="text-sm font-medium">{field.labelZh}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
