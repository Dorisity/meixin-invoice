import type { TodayStatsData } from '@/types'
import { TrendingUp, Clock, Zap } from 'lucide-react'

interface TodayStatsProps {
  data: TodayStatsData
}

export function TodayStats({ data }: TodayStatsProps) {
  const stats = [
    {
      icon: Zap,
      labelZh: '今日处理量',
      value: data.processedCount,
      unit: '笔',
      iconColor: 'text-primary',
      bgColor: 'bg-primary/8',
    },
    {
      icon: TrendingUp,
      labelZh: '直通率',
      value: `${data.stpRate}%`,
      unit: '',
      iconColor: 'text-success',
      bgColor: 'bg-success/8',
    },
    {
      icon: Clock,
      labelZh: '平均处理时长',
      value: data.avgProcessingTime,
      unit: '',
      iconColor: 'text-warning',
      bgColor: 'bg-warning/8',
    },
  ]

  return (
    <div className="bg-white rounded-xl shadow-sm border border-border-light p-5">
      <h3 className="text-sm font-medium text-text-secondary mb-4">
        今日统计
      </h3>
      <div className="space-y-4">
        {stats.map((stat) => (
          <div key={stat.labelZh} className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${stat.bgColor}`}>
              <stat.icon size={16} className={stat.iconColor} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-text-muted">
                {stat.labelZh}
              </div>
              <div className="text-lg font-bold text-text-primary">
                {stat.value}
                {stat.unit && (
                  <span className="text-xs font-normal text-text-muted ml-1">
                    {stat.unit}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
