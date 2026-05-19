import { useState, useEffect, useRef } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { TrainingJob } from '@/types'
import { Play, Upload, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

export function ModelTrainingTab() {
  const [job, setJob] = useState<TrainingJob | null>(null)
  const [selectedDataset, setSelectedDataset] = useState('review_records')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => { api.aiTraining.getJobs().then(setJob) }, [])

  const datasetOptions = [
    { value: 'review_records', labelZh: '待复核修正记录', count: 156 },
    { value: 'history', labelZh: '历史记录', count: 1250 },
    { value: 'supplier_vn', labelZh: '指定供应商 - 越南咖啡豆', count: 89 },
  ]

  const currentDataset = datasetOptions.find(d => d.value === selectedDataset)!

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [])

  const handleStartTraining = () => {
    setJob(prev => ({
      ...prev,
      status: 'training',
      statusLabelZh: '训练中',
      progress: 0,
      startedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      sampleCount: currentDataset.count,
    }))

    intervalRef.current = setInterval(() => {
      setJob(prev => {
        if (prev.progress >= 100) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          return {
            ...prev,
            status: 'completed' as const,
            statusLabelZh: '已完成',
            progress: 100,
            newAccuracy: +(prev.oldAccuracy + Math.random() * 3 + 0.5).toFixed(1),
            completedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
          }
        }
        return { ...prev, progress: Math.min(prev.progress + Math.random() * 15 + 5, 100) }
      })
    }, 800)
  }

  const handlePublish = () => {
    setJob(prev => ({
      ...prev,
      status: 'idle' as const,
      statusLabelZh: '待开始',
      progress: 0,
      oldAccuracy: prev.newAccuracy || prev.oldAccuracy,
      newAccuracy: null,
      startedAt: null,
      completedAt: null,
    }))
  }

  const handleCancel = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    api.aiTraining.getJobs().then(setJob)
  }

  return (
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-5">
          <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
            <h3 className="text-sm font-semibold text-text-primary mb-4">训练数据集</h3>
            <div className="space-y-2">
              {datasetOptions.map((ds) => (
                <label
                  key={ds.value}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors',
                    selectedDataset === ds.value
                      ? 'border-primary bg-primary/5'
                      : 'border-border-light hover:bg-gray-50'
                  )}
                >
                  <input
                    type="radio"
                    name="dataset"
                    value={ds.value}
                    checked={selectedDataset === ds.value}
                    onChange={() => setSelectedDataset(ds.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <div className="flex-1">
                    <div className="text-sm text-text-primary font-medium">{ds.labelZh}</div>
                    <div className="text-[10px] text-text-muted">{ds.count} 样本</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
            <h3 className="text-sm font-semibold text-text-primary mb-4">训练操作</h3>
            {job.status === 'idle' && (
              <button
                onClick={handleStartTraining}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark"
              >
                <Play className="w-4 h-4" />
                开始训练
              </button>
            )}
            {job.status === 'training' && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-primary">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>训练中...</span>
                </div>
                <button
                  onClick={handleCancel}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50"
                >
                  <X className="w-4 h-4" />
                  取消训练
                </button>
              </div>
            )}
            {job.status === 'completed' && (
              <div className="space-y-3">
                <button
                  onClick={handlePublish}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark"
                >
                  <CheckCircle className="w-4 h-4" />
                  发布新版本
                </button>
                <button
                  onClick={handleCancel}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50"
                >
                  <X className="w-4 h-4" />
                  放弃结果
                </button>
              </div>
            )}
            {job.status === 'failed' && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-red-600">
                  <AlertCircle className="w-4 h-4" />
                  训练失败
                </div>
                <button
                  onClick={handleStartTraining}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark"
                >
                  <Play className="w-4 h-4" />
                  重新训练
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
            <h3 className="text-sm font-semibold text-text-primary mb-4">训练进度</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-text-muted">状态</span>
                  <span className={cn(
                    'text-xs font-medium',
                    job.status === 'completed' ? 'text-green-600' : job.status === 'training' ? 'text-primary' : job.status === 'failed' ? 'text-red-600' : 'text-text-muted'
                  )}>
                    {job.statusLabelZh}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-text-muted">进度</span>
                  <span className="text-xs font-medium text-text-primary">{Math.round(job.progress)}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all duration-300',
                      job.status === 'completed' ? 'bg-green-500' : job.status === 'failed' ? 'bg-red-500' : 'bg-primary'
                    )}
                    style={{ width: `${job.progress}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-text-muted">数据集：</span>
                  <span className="ml-1 text-text-primary">{currentDataset.labelZh}</span>
                </div>
                <div>
                  <span className="text-text-muted">样本数：</span>
                  <span className="ml-1 text-text-primary">{currentDataset.count}</span>
                </div>
                {job.startedAt && (
                  <div>
                    <span className="text-text-muted">开始时间：</span>
                    <span className="ml-1 text-text-primary text-xs">{job.startedAt}</span>
                  </div>
                )}
                {job.completedAt && (
                  <div>
                    <span className="text-text-muted">完成时间：</span>
                    <span className="ml-1 text-text-primary text-xs">{job.completedAt}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
            <h3 className="text-sm font-semibold text-text-primary mb-4">训练结果</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-xs text-text-muted mb-1">旧模型准确率</div>
                <div className="text-2xl font-bold text-text-primary">{job.oldAccuracy}%</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-xs text-text-muted mb-1">新模型准确率</div>
                <div className={cn(
                  'text-2xl font-bold',
                  job.newAccuracy && job.newAccuracy > job.oldAccuracy ? 'text-green-600' : 'text-text-primary'
                )}>
                  {job.newAccuracy ? `${job.newAccuracy}%` : '-'}
                </div>
              </div>
            </div>
            {job.newAccuracy && job.newAccuracy > job.oldAccuracy && (
              <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-100">
                <span className="text-xs text-green-700">
                  新模型准确率提升 {(job.newAccuracy - job.oldAccuracy).toFixed(1)}%，建议发布新版本。
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
