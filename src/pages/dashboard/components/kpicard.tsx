import { cn } from '@/utils/cn'
import type { KpiCardData } from '@/types'
import {
  Layers,
  PenLine,
  GitCompareArrows,
  ShieldCheck,
  Send,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Layers,
  PenLine,
  GitCompareArrows,
  ShieldCheck,
  Send,
}

const colorMap = {
  primary: {
    bg: 'bg-primary/8',
    icon: 'text-primary',
    border: 'border-primary/15',
  },
  warning: {
    bg: 'bg-warning/8',
    icon: 'text-warning',
    border: 'border-warning/15',
  },
  danger: {
    bg: 'bg-danger/8',
    icon: 'text-danger',
    border: 'border-danger/15',
  },
  success: {
    bg: 'bg-success/8',
    icon: 'text-success',
    border: 'border-success/15',
  },
  info: {
    bg: 'bg-blue-50',
    icon: 'text-blue-500',
    border: 'border-blue-100',
  },
}

interface KpiCardProps {
  data: KpiCardData
  onClick?: () => void
}

export function KpiCard({ data, onClick }: KpiCardProps) {
  const Icon = iconMap[data.icon]
  const colors = colorMap[data.color]

  return (
    <button
      onClick={onClick}
      className={cn(
        'bg-white rounded-xl shadow-sm border border-border-light p-5 flex flex-col items-center justify-center gap-3 h-full',
        'hover:shadow-md hover:border-primary/20 transition-all duration-200 cursor-pointer text-left w-full'
      )}
    >
      <div
        className={cn(
          'w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0',
          colors.bg,
          colors.border,
          'border'
        )}
      >
        {Icon && <Icon size={20} className={colors.icon} />}
      </div>
      <div className="min-w-0 text-center">
        <div className="text-xs text-text-secondary mb-1">
          {data.labelZh}
        </div>
        <div className="text-2xl font-bold text-text-primary">{data.count}</div>
      </div>
    </button>
  )
}
