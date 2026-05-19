import { useState, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { MatchRuleConfig, InvoiceTemplate } from '@/types'
import { Save, FlaskConical, BookOpen, ChevronDown, Plus, Trash2, GripVertical, Play, Eye } from 'lucide-react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

const fieldOptions = [
  { value: 'amount', labelZh: '金额' },
  { value: 'unit_price', labelZh: '单价' },
  { value: 'quantity', labelZh: '数量' },
  { value: 'tax_rate', labelZh: '税率' },
  { value: 'supplier', labelZh: '供应商' },
  { value: 'market', labelZh: '市场' },
  { value: 'confidence', labelZh: '置信度' },
]

const operatorOptions = [
  { value: 'gt', labelZh: '大于' },
  { value: 'lt', labelZh: '小于' },
  { value: 'gte', labelZh: '大于等于' },
  { value: 'lte', labelZh: '小于等于' },
  { value: 'eq', labelZh: '等于' },
  { value: 'neq', labelZh: '不等于' },
  { value: 'contains', labelZh: '包含' },
]

const defaultRules: RuleBlock[] = [
  { id: 'rb-1', type: 'condition', fieldZh: '金额', fieldEn: 'Amount', operator: 'gt', operatorLabelZh: '大于', operatorLabelEn: '>', value: 50000 },
  { id: 'rb-2', type: 'operator', logicOp: 'AND' },
  { id: 'rb-3', type: 'condition', fieldZh: '市场', fieldEn: 'Market', operator: 'eq', operatorLabelZh: '等于', operatorLabelEn: '=', value: '越南' },
  { id: 'rb-4', type: 'operator', logicOp: 'OR' },
  { id: 'rb-5', type: 'condition', fieldZh: '置信度', fieldEn: 'Confidence', operator: 'lt', operatorLabelZh: '小于', operatorLabelEn: '<', value: 80 },
]

function SortableConditionBlock({ block, onUpdate, onRemove, onToggleLogic }: {
  block: RuleBlock
  onUpdate: (id: string, key: string, value: string | number) => void
  onRemove: (id: string) => void
  onToggleLogic: (id: string) => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 50 : undefined,
  }

  if (block.type === 'operator') {
    return (
      <div ref={setNodeRef} style={style} className="flex items-center justify-center py-1">
        <button
          onClick={() => onToggleLogic(block.id)}
          className={cn(
            'px-4 py-1 rounded-full text-xs font-bold transition-colors',
            block.logicOp === 'AND'
              ? 'bg-primary/10 text-primary hover:bg-primary/20'
              : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
          )}
        >
          {block.logicOp}
        </button>
      </div>
    )
  }

  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-2 p-3 rounded-lg border border-border-light bg-gray-50/50 hover:bg-gray-50 group">
      <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing flex-shrink-0">
        <GripVertical className="w-4 h-4 text-text-muted hover:text-text-primary" />
      </button>
      <select
        value={fieldOptions.find(f => f.labelZh === block.fieldZh)?.value || 'amount'}
        onChange={e => onUpdate(block.id, 'field', e.target.value)}
        className="px-2 py-1.5 border border-border-light rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-primary"
      >
        {fieldOptions.map(f => (
          <option key={f.value} value={f.value}>{f.labelZh}</option>
        ))}
      </select>
      <select
        value={block.operator}
        onChange={e => onUpdate(block.id, 'operator', e.target.value)}
        className="px-2 py-1.5 border border-border-light rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-primary"
      >
        {operatorOptions.map(o => (
          <option key={o.value} value={o.value}>{o.labelZh}</option>
        ))}
      </select>
      <input
        type="text"
        value={block.value ?? ''}
        onChange={e => onUpdate(block.id, 'value', e.target.value)}
        className="flex-1 px-2 py-1.5 border border-border-light rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-primary"
        placeholder="值"
      />
      <button
        onClick={() => onRemove(block.id)}
        className="w-6 h-6 flex items-center justify-center rounded text-text-muted hover:text-red-500 hover:bg-red-50"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}

export function MatchRulesTab() {
  const [configs, setConfigs] = useState<MatchRuleConfig[]>([])
  const [invoiceTemplatesData, setInvoiceTemplatesData] = useState<InvoiceTemplate[]>([])

  useEffect(() => {
    api.settings.getMatchRules().then(setConfigs)
    api.settings.getTemplates().then(setInvoiceTemplatesData)
  }, [])
  const [selectedMarket, setSelectedMarket] = useState('sg')
  const [showTemplate, setShowTemplate] = useState(false)
  const [saved, setSaved] = useState(false)
  const [activeSubTab, setActiveSubTab] = useState<'basic' | 'engine'>('basic')
  const [rules, setRules] = useState<RuleBlock[]>(defaultRules)
  const [testInput, setTestInput] = useState('{ "amount": 60000, "market": "越南", "confidence": 75 }')
  const [testResult, setTestResult] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      setRules(prev => {
        const oldIndex = prev.findIndex(b => b.id === active.id)
        const newIndex = prev.findIndex(b => b.id === over.id)
        return arrayMove(prev, oldIndex, newIndex)
      })
    }
  }

  const currentConfig = configs.find(c => c.market === selectedMarket) || configs[0]

  const handleFieldToggle = (field: string) => {
    setConfigs(prev =>
      prev.map(c =>
        c.market === selectedMarket
          ? { ...c, matchFields: c.matchFields.map(f => (f.field === field ? { ...f, enabled: !f.enabled } : f)) }
          : c
      )
    )
    setSaved(false)
  }

  const handleToleranceChange = (key: 'priceTolerance' | 'quantityTolerance' | 'amountTolerance', value: number) => {
    setConfigs(prev =>
      prev.map(c => (c.market === selectedMarket ? { ...c, [key]: value } : c))
    )
    setSaved(false)
  }

  const handleThresholdChange = (value: number) => {
    setConfigs(prev =>
      prev.map(c => (c.market === selectedMarket ? { ...c, autoMatchThreshold: value } : c))
    )
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const addCondition = () => {
    const newBlock: RuleBlock = {
      id: `rb-${Date.now()}`,
      type: 'condition',
      fieldZh: '金额', fieldEn: 'Amount',
      operator: 'gt', operatorLabelZh: '大于', operatorLabelEn: '>',
      value: 0,
    }
    if (rules.length > 0) {
      const logicBlock: RuleBlock = {
        id: `rb-${Date.now()}-op`,
        type: 'operator',
        logicOp: 'AND',
      }
      setRules(prev => [...prev, logicBlock, newBlock])
    } else {
      setRules([newBlock])
    }
  }

  const removeBlock = (id: string) => {
    setRules(prev => {
      const filtered = prev.filter(b => b.id !== id)
      if (filtered.length > 0 && filtered[0].type === 'operator') {
        return filtered.slice(1)
      }
      if (filtered.length > 0 && filtered[filtered.length - 1].type === 'operator') {
        return filtered.slice(0, -1)
      }
      return filtered
    })
  }

  const toggleLogicOp = (id: string) => {
    setRules(prev =>
      prev.map(b => (b.id === id && b.type === 'operator') ? { ...b, logicOp: b.logicOp === 'AND' ? 'OR' : 'AND' } : b)
    )
  }

  const updateCondition = (id: string, key: string, value: string | number) => {
    setRules(prev =>
      prev.map(b => {
        if (b.id !== id || b.type !== 'condition') return b
        if (key === 'field') {
          const field = fieldOptions.find(f => f.value === value)
          return { ...b, fieldZh: field?.labelZh || '', fieldEn: field?.labelZh || '', [key]: value }
        }
        if (key === 'operator') {
          const op = operatorOptions.find(o => o.value === value)
          return { ...b, operatorLabelZh: op?.labelZh || '', operatorLabelEn: op?.labelZh || '', operator: String(value) }
        }
        return { ...b, [key]: value }
      })
    )
  }

  const handleTest = () => {
    try {
      const input = JSON.parse(testInput)
      let result = '规则评估结果：\n\n'
      let matchAny = false
      let currentGroup: RuleBlock[] = []
      const groups: RuleBlock[][] = []

      rules.forEach(block => {
        if (block.type === 'operator' && block.logicOp === 'OR') {
          if (currentGroup.length > 0) groups.push(currentGroup)
          currentGroup = []
        } else {
          currentGroup.push(block)
        }
      })
      if (currentGroup.length > 0) groups.push(currentGroup)

      groups.forEach((group, gi) => {
        let groupMatch = true
        group.forEach(block => {
          if (block.type !== 'condition') return
          const fieldValue = input[block.fieldEn?.toLowerCase() || block.value as string]
          const testVal = Number(block.value) || block.value
          let condResult = false
          switch (block.operator) {
            case 'gt': condResult = Number(fieldValue) > Number(testVal); break
            case 'lt': condResult = Number(fieldValue) < Number(testVal); break
            case 'gte': condResult = Number(fieldValue) >= Number(testVal); break
            case 'lte': condResult = Number(fieldValue) <= Number(testVal); break
            case 'eq': condResult = String(fieldValue) === String(testVal); break
            case 'neq': condResult = String(fieldValue) !== String(testVal); break
            case 'contains': condResult = String(fieldValue).includes(String(testVal)); break
          }
          result += `${block.fieldZh}(${fieldValue}) ${block.operatorLabelZh} ${block.value} → ${condResult ? '✓ 通过' : '✗ 不通过'}\n`
          groupMatch = groupMatch && condResult
        })
        result += `→ 组${gi + 1}: ${groupMatch ? '✓ 匹配' : '✗ 不匹配'}\n\n`
        matchAny = matchAny || groupMatch
      })

      result += `最终结果：${matchAny ? '✓ 规则匹配' : '✗ 规则不匹配'}`
      setTestResult(result)
    } catch {
      setTestResult('JSON格式错误')
    }
  }

  const generateRuleDescription = () => {
    return rules
      .filter(block => block.type === 'condition')
      .map(block => {
        return `${block.fieldZh} ${block.operatorLabelZh} ${block.value}`
      }).join(' ')
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowTemplate(!showTemplate)}
            className="flex items-center gap-1.5 px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50"
          >
            <BookOpen className="w-4 h-4" />
            模板管理
          </button>
          <button
            onClick={handleSave}
            className={cn(
              'flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm transition-colors',
              saved ? 'bg-green-50 text-green-600' : 'bg-primary text-white hover:bg-primary-light'
            )}
          >
            <Save className="w-4 h-4" />
            {saved ? '已保存' : '保存'}
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setActiveSubTab('basic')}
          className={cn(
            'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
            activeSubTab === 'basic' ? 'bg-primary text-white' : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
          )}
        >
          基础配置
        </button>
        <button
          onClick={() => setActiveSubTab('engine')}
          className={cn(
            'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
            activeSubTab === 'engine' ? 'bg-primary text-white' : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
          )}
        >
          规则引擎
        </button>
      </div>

      {showTemplate && (
        <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-4">发票模板管理</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border-light bg-gray-50/50">
                  <th className="px-4 py-3 text-xs font-medium text-text-muted text-left">模板名称</th>
                  <th className="px-4 py-3 text-xs font-medium text-text-muted text-center">版本</th>
                  <th className="px-4 py-3 text-xs font-medium text-text-muted text-center">字段映射</th>
                  <th className="px-4 py-3 text-xs font-medium text-text-muted text-center">更新时间</th>
                </tr>
              </thead>
              <tbody>
                {invoiceTemplatesData.map((tpl) => (
                  <tr key={tpl.id} className="border-b border-border-light hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-text-primary">{tpl.nameZh}</td>
                    <td className="px-4 py-3 text-xs text-text-secondary text-center">v{tpl.version}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1 justify-center">
                        {tpl.fieldMappings.slice(0, 3).map((fm, i) => (
                          <span key={i} className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded">
                            {fm.systemFieldZh}
                          </span>
                        ))}
                        {tpl.fieldMappings.length > 3 && (
                          <span className="text-xs text-text-muted">+{tpl.fieldMappings.length - 3} 更多</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-text-muted">{tpl.updatedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'basic' && (
        <>
          <div className="flex gap-6">
            <div className="w-48 flex-shrink-0">
              <div className="bg-white rounded-xl shadow-sm border border-border-light overflow-hidden">
                <div className="px-4 py-3 bg-gray-50 border-b border-border-light">
                  <span className="text-sm font-medium text-text-primary">市场</span>
                </div>
                {configs.map(c => (
                  <button
                    key={c.market}
                    onClick={() => setSelectedMarket(c.market)}
                    className={cn(
                      'w-full px-4 py-2.5 text-sm text-left border-b border-border-light last:border-0 transition-colors',
                      c.market === selectedMarket ? 'bg-primary/5 text-primary font-medium' : 'text-text-secondary hover:bg-gray-50'
                    )}
                  >
                    {c.marketLabelZh}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
                <h3 className="text-sm font-semibold text-text-primary mb-4">匹配字段配置</h3>
                <div className="space-y-2">
                  {currentConfig.matchFields.map(f => (
                    <div key={f.field} className="flex items-center justify-between py-2 border-b border-border-light last:border-0">
                      <span className="text-sm text-text-primary">{f.labelZh}</span>
                      <button
                        onClick={() => handleFieldToggle(f.field)}
                        className={cn(
                          'w-10 h-5 rounded-full transition-colors relative',
                          f.enabled ? 'bg-primary' : 'bg-gray-300'
                        )}
                      >
                        <span className={cn(
                          'absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform',
                          f.enabled ? 'left-5' : 'left-0.5'
                        )} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
                <h3 className="text-sm font-semibold text-text-primary mb-4">容差配置</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-text-secondary mb-2">价格容差</label>
                    <input
                      type="number"
                      value={currentConfig.priceTolerance}
                      onChange={e => handleToleranceChange('priceTolerance', Number(e.target.value))}
                      className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <p className="text-[10px] text-text-muted mt-1">如 5 表示 ±5%</p>
                  </div>
                  <div>
                    <label className="block text-sm text-text-secondary mb-2">数量容差</label>
                    <input
                      type="number"
                      value={currentConfig.quantityTolerance}
                      onChange={e => handleToleranceChange('quantityTolerance', Number(e.target.value))}
                      className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <p className="text-[10px] text-text-muted mt-1">如 10 表示 ±10</p>
                  </div>
                  <div>
                    <label className="block text-sm text-text-secondary mb-2">金额容差</label>
                    <input
                      type="number"
                      value={currentConfig.amountTolerance}
                      onChange={e => handleToleranceChange('amountTolerance', Number(e.target.value))}
                      className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <p className="text-[10px] text-text-muted mt-1">如 50 表示 ±50元</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
                <h3 className="text-sm font-semibold text-text-primary mb-4">自动匹配阈值</h3>
                <input
                  type="number"
                  value={currentConfig.autoMatchThreshold}
                  onChange={e => handleThresholdChange(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <p className="text-[10px] text-text-muted mt-1">信心分数达到此阈值时自动匹配，低于此值进入人工审核</p>
              </div>
            </div>
          </div>
        </>
      )}

      {activeSubTab === 'engine' && (
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-primary">规则构建器</h3>
                <button
                  onClick={addCondition}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-white rounded-lg text-xs hover:bg-primary-light"
                >
                  <Plus className="w-3.5 h-3.5" />
                  添加条件
                </button>
              </div>

              {rules.length === 0 ? (
                <div className="text-center py-8 text-text-muted text-sm">
                  点击"添加条件"开始构建规则
                </div>
              ) : (
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                  <SortableContext items={rules.map(r => r.id)} strategy={verticalListSortingStrategy}>
                    <div className="space-y-2">
                      {rules.map(block => (
                        <SortableConditionBlock
                          key={block.id}
                          block={block}
                          onUpdate={updateCondition}
                          onRemove={removeBlock}
                          onToggleLogic={toggleLogicOp}
                        />
                      ))}
                    </div>
                  </SortableContext>
                </DndContext>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
              <h3 className="text-sm font-semibold text-text-primary mb-3">规则预览</h3>
              {rules.length > 0 ? (
                <pre className="bg-gray-50 p-3 rounded-lg text-xs text-text-primary overflow-x-auto">{`IF (\n${rules.map(block => {
                  if (block.type === 'operator') return `  ${block.logicOp}`
                  return `  ${block.fieldZh} ${block.operatorLabelZh} ${block.value}`
                }).join('\n')}\n) THEN route_to_queue`}</pre>
              ) : (
                <pre className="bg-gray-50 p-3 rounded-lg text-xs text-text-muted">暂无规则定义</pre>
              )}
              <div className="mt-3 p-3 bg-primary/5 rounded-lg">
                <div className="text-xs text-text-muted mb-1">自然语言描述</div>
                <div className="text-sm text-text-primary">
                  {rules.length > 0
                    ? `当 ${generateRuleDescription()} 时，触发路由`
                    : '暂无规则'
                  }
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
              <h3 className="text-sm font-semibold text-text-primary mb-3">规则测试</h3>
              <div className="mb-3">
                <label className="block text-xs text-text-muted mb-1.5">输入测试数据</label>
                <textarea
                  value={testInput}
                  onChange={e => setTestInput(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 font-mono resize-none"
                />
              </div>
              <button
                onClick={handleTest}
                className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-light"
              >
                <Play className="w-4 h-4" />
                运行测试
              </button>
              {testResult && (
                <pre className="mt-3 p-3 bg-gray-50 rounded-lg text-xs text-text-primary whitespace-pre-wrap">{testResult}</pre>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
              <h3 className="text-sm font-semibold text-text-primary mb-3">使用说明</h3>
              <div className="space-y-2">
                {[
                  '点击"添加条件"创建条件卡片',
                  '选择字段、运算符和值',
                  '点击AND/OR切换逻辑关系',
                  '在右侧输入JSON测试数据验证规则',
                  'OR分隔的条件组之间是"或"关系，组内AND条件是"与"关系',
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 text-[10px] font-bold">{i + 1}</span>
                    <span className="text-sm text-text-secondary">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
