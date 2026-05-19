import { useState, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { KnowledgeVersion } from '@/types'
import { Eye, GitCompare, RotateCcw, X, Check } from 'lucide-react'

export function KnowledgeBaseTab() {
  const [versions, setVersions] = useState<KnowledgeVersion[]>([])

  useEffect(() => { api.aiTraining.getKnowledge().then(setVersions) }, [])
  const [detailVersion, setDetailVersion] = useState<KnowledgeVersion | null>(null)
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [showCompare, setShowCompare] = useState(false)
  const [rollbackConfirmId, setRollbackConfirmId] = useState<string | null>(null)

  const toggleCompare = (id: string) => {
    setCompareIds(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id)
      if (prev.length >= 2) return [prev[1], id]
      return [...prev, id]
    })
  }

  const handleCompare = () => {
    if (compareIds.length === 2) setShowCompare(true)
  }

  const compareA = versions.find(v => v.id === compareIds[0])
  const compareB = versions.find(v => v.id === compareIds[1])

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-3">
          {compareIds.length === 2 && (
            <button
              onClick={handleCompare}
              className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark"
            >
              <GitCompare className="w-4 h-4" />
              版本对比
            </button>
          )}
          <span className="text-xs text-text-muted">已选 {compareIds.length}/2 个版本</span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-text-muted">
                <th className="px-4 py-3 font-medium w-10">对比</th>
                <th className="text-left px-4 py-3 font-medium">版本号</th>
                <th className="text-left px-4 py-3 font-medium">发布时间</th>
                <th className="text-left px-4 py-3 font-medium">样本数</th>
                <th className="text-left px-4 py-3 font-medium">准确率</th>
                <th className="text-left px-4 py-3 font-medium">发布人</th>
                <th className="text-left px-4 py-3 font-medium">状态</th>
                <th className="text-left px-4 py-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {versions.map((version) => (
                <tr key={version.id} className="border-t border-border-light hover:bg-gray-50">
                  <td className="px-4 py-3 text-center">
                    <input
                      type="checkbox"
                      checked={compareIds.includes(version.id)}
                      onChange={() => toggleCompare(version.id)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  <td className="px-4 py-3 font-mono font-medium text-text-primary">{version.version}</td>
                  <td className="px-4 py-3 text-xs text-text-secondary">{version.releasedAt}</td>
                  <td className="px-4 py-3 text-text-primary">{version.sampleCount.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-green-600 font-semibold">{version.accuracy}%</span>
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden max-w-[80px]">
                        <div
                          className="h-full bg-green-500 rounded-full"
                          style={{ width: `${version.accuracy}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-text-secondary">{version.releasedByZh}</td>
                  <td className="px-4 py-3">
                    <span className={cn(
                      'text-xs px-2 py-0.5 rounded font-medium',
                      version.status === 'current' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'
                    )}>
                      {version.statusLabelZh}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setDetailVersion(version)}
                        className="flex items-center gap-1 text-primary hover:bg-red-50 px-2 py-1 rounded text-xs"
                      >
                        <Eye className="w-3 h-3" />
                        详情
                      </button>
                      {version.status !== 'current' && (
                        <button
                          onClick={() => setRollbackConfirmId(version.id)}
                          className="flex items-center gap-1 text-amber-600 hover:bg-amber-50 px-2 py-1 rounded text-xs"
                        >
                          <RotateCcw className="w-3 h-3" />
                          回滚
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {detailVersion && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setDetailVersion(null)}>
          <div className="bg-white rounded-xl shadow-xl w-[600px] max-h-[80vh] overflow-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-border-light sticky top-0 bg-white">
              <h3 className="font-semibold text-text-primary">版本详情</h3>
              <button onClick={() => setDetailVersion(null)} className="w-7 h-7 flex items-center justify-center rounded-lg text-text-muted hover:bg-gray-100">
                <X size={14} />
              </button>
            </div>
            <div className="px-5 py-4 space-y-4">
              <div className="space-y-2 text-sm">
                <div><span className="text-text-muted">版本号：</span> <span className="font-mono font-medium">{detailVersion.version}</span></div>
                <div><span className="text-text-muted">发布时间：</span> {detailVersion.releasedAt}</div>
                <div><span className="text-text-muted">样本数：</span> {detailVersion.sampleCount.toLocaleString()}</div>
                <div><span className="text-text-muted">准确率：</span> <span className="text-green-600 font-semibold">{detailVersion.accuracy}%</span></div>
                <div><span className="text-text-muted">发布人：</span> {detailVersion.releasedByZh}</div>
                <div><span className="text-text-muted">状态：</span> {detailVersion.statusLabelZh}</div>
              </div>

              {detailVersion.sampleBreakdown && (
                <div>
                  <h4 className="text-sm font-medium text-text-primary mb-3">样本构成</h4>
                  <div className="space-y-2">
                    {detailVersion.sampleBreakdown.map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-xs text-text-muted w-20">{item.sourceZh}</span>
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${(item.count / detailVersion.sampleCount) * 100}%` }} />
                        </div>
                        <span className="text-xs text-text-muted w-16 text-right">{item.count} ({Math.round((item.count / detailVersion.sampleCount) * 100)}%)</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {detailVersion.accuracyDetails && (
                <div>
                  <h4 className="text-sm font-medium text-text-primary mb-3">字段准确率</h4>
                  <div className="space-y-2">
                    {detailVersion.accuracyDetails.map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-xs text-text-muted w-20">{item.fieldZh}</span>
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className={cn('h-full rounded-full', item.rate >= 90 ? 'bg-green-500' : item.rate >= 85 ? 'bg-amber-500' : 'bg-red-500')} style={{ width: `${item.rate}%` }} />
                        </div>
                        <span className={cn('text-xs font-medium w-12 text-right', item.rate >= 90 ? 'text-green-600' : item.rate >= 85 ? 'text-amber-600' : 'text-red-600')}>{item.rate}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showCompare && compareA && compareB && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setShowCompare(false)}>
          <div className="bg-white rounded-xl shadow-xl w-[700px] max-h-[80vh] overflow-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-border-light sticky top-0 bg-white">
              <h3 className="font-semibold text-text-primary">版本对比</h3>
              <button onClick={() => setShowCompare(false)} className="w-7 h-7 flex items-center justify-center rounded-lg text-text-muted hover:bg-gray-100">
                <X size={14} />
              </button>
            </div>
            <div className="px-5 py-4">
              <div className="grid grid-cols-3 gap-4 mb-4 text-xs font-medium text-text-muted">
                <div>指标</div>
                <div className="text-center">{compareA.version}</div>
                <div className="text-center">{compareB.version}</div>
              </div>
              {[
                { labelZh: '样本数', a: compareA.sampleCount.toLocaleString(), b: compareB.sampleCount.toLocaleString() },
                { labelZh: '准确率', a: `${compareA.accuracy}%`, b: `${compareB.accuracy}%` },
                { labelZh: '发布时间', a: compareA.releasedAt, b: compareB.releasedAt },
                { labelZh: '发布人', a: compareA.releasedByZh, b: compareB.releasedByZh },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-3 gap-4 py-2 border-b border-border-light">
                  <div className="text-text-secondary text-sm">{row.labelZh}</div>
                  <div className="text-center text-text-primary text-sm">{row.a}</div>
                  <div className="text-center text-text-primary text-sm">{row.b}</div>
                </div>
              ))}
              {compareA.accuracyDetails && compareB.accuracyDetails && (
                <div className="mt-5">
                  <h4 className="text-sm font-medium text-text-primary mb-3">字段准确率对比</h4>
                  <div className="grid grid-cols-3 gap-4 mb-2 text-xs font-medium text-text-muted">
                    <div>字段</div>
                    <div className="text-center">{compareA.version}</div>
                    <div className="text-center">{compareB.version}</div>
                  </div>
                  {compareA.accuracyDetails.map((field, i) => {
                    const fieldB = compareB.accuracyDetails[i]
                    const diff = fieldB ? field.rate - fieldB.rate : 0
                    return (
                      <div key={i} className="grid grid-cols-3 gap-4 text-xs py-1.5 border-b border-border-light">
                        <span className="text-text-secondary">{field.fieldZh}</span>
                        <span className="text-center text-primary">{field.rate}%</span>
                        <span className="text-center text-blue-600">
                          {fieldB?.rate}%
                          {diff !== 0 && (
                            <span className={cn('ml-1', diff > 0 ? 'text-green-600' : 'text-red-600')}>
                              ({diff > 0 ? '+' : ''}{diff.toFixed(1)}%)
                            </span>
                          )}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {rollbackConfirmId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setRollbackConfirmId(null)}>
          <div className="bg-white rounded-xl shadow-xl w-[400px]" onClick={e => e.stopPropagation()}>
            <div className="p-5">
              <h3 className="font-semibold text-text-primary mb-2">确认回滚</h3>
              <p className="text-sm text-text-secondary">确定要回滚到版本 {versions.find(v => v.id === rollbackConfirmId)?.version} 吗？当前版本将被标记为历史版本。</p>
            </div>
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-border-light">
              <button onClick={() => setRollbackConfirmId(null)} className="px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50">取消</button>
              <button onClick={() => { setRollbackConfirmId(null); alert('已回滚') }} className="px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark">确认回滚</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
