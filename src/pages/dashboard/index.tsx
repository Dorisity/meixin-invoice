import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { WelcomeBanner } from './components/welcomebanner'
import { KpiCard } from './components/kpicard'
import { TodayStats } from './components/todaystats'
import { RecentInvoiceList } from './components/RecentInvoiceList'
import { api } from '@/services/api'
import type { KpiCardData, TodayStatsData, RecentInvoice } from '@/types'

const kpiRouteMap: Record<string, string> = {
  'pending-classify': '/processing/classify',
  'pending-correction': '/processing/correction',
  'pending-match': '/processing/match',
  'pending-approval': '/processing/approval',
  'pending-posting': '/posting/pending',
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const [kpiData, setKpiData] = useState<KpiCardData[]>([])
  const [statsData, setStatsData] = useState<TodayStatsData>({ processedCount: 0, stpRate: 0, avgProcessingTime: '' })
  const [recentData, setRecentData] = useState<RecentInvoice[]>([])

  useEffect(() => {
    api.dashboard.getKpi().then(setKpiData)
    api.dashboard.getStats().then(setStatsData)
    api.dashboard.getRecent().then(setRecentData)
  }, [])

  const handleKpiClick = (id: string) => {
    const route = kpiRouteMap[id]
    if (route) {
      navigate(route)
    }
  }

  const handleRefresh = () => {
    api.dashboard.getKpi().then(setKpiData)
    api.dashboard.getStats().then(setStatsData)
    api.dashboard.getRecent().then(setRecentData)
  }

  return (
    <div className="p-6 space-y-6">
      <WelcomeBanner
        userNameZh="张明"
        onRefresh={handleRefresh}
      />

      <div className="flex gap-6 items-stretch">
        <div className="flex-1 min-w-0">
          <div className="grid grid-cols-5 gap-4 h-full">
            {kpiData.map((card) => (
              <KpiCard
                key={card.id}
                data={card}
                onClick={() => handleKpiClick(card.id)}
              />
            ))}
          </div>
        </div>
        <div className="w-64 flex-shrink-0">
          <TodayStats data={statsData} />
        </div>
      </div>

      <RecentInvoiceList data={recentData} />
    </div>
  )
}
