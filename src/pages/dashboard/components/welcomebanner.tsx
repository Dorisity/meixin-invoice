import { RefreshCw } from 'lucide-react'

interface WelcomeBannerProps {
  userNameZh: string
  onRefresh?: () => void
}

export function WelcomeBanner({ userNameZh, onRefresh }: WelcomeBannerProps) {
  const today = new Date()
  const dateStr = today.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })

  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-xl font-bold text-text-primary">
          {userNameZh}
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          {dateStr}
        </p>
      </div>
      <button
        onClick={onRefresh}
        className="flex items-center gap-2 px-4 py-2 text-sm text-text-secondary bg-white rounded-lg border border-border-light shadow-sm hover:border-primary/30 hover:text-primary transition-colors"
      >
        <RefreshCw size={14} />
        刷新
      </button>
    </div>
  )
}
