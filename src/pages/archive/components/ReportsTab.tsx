import { useState, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import { Download, RefreshCw, TrendingUp, TrendingDown, AlertTriangle, Clock } from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, PieChart, Pie, Cell, LineChart, Line,
} from 'recharts'

const trendData = [
  { date: '04-01', processed: 8, exceptions: 1, ocrRate: 88 },
  { date: '04-05', processed: 12, exceptions: 0, ocrRate: 89 },
  { date: '04-10', processed: 15, exceptions: 2, ocrRate: 87 },
  { date: '04-15', processed: 10, exceptions: 1, ocrRate: 90 },
  { date: '04-20', processed: 18, exceptions: 1, ocrRate: 91 },
  { date: '04-25', processed: 14, exceptions: 2, ocrRate: 89 },
]

const monthlyCompareData = [
  { month: '1月', received: 142, processed: 138 },
  { month: '2月', received: 128, processed: 125 },
  { month: '3月', received: 155, processed: 150 },
  { month: '4月', received: 168, processed: 156 },
]

export function ReportsTab() {
  const [activeTab, setActiveTab] = useState<'monitor' | 'exception' | 'unpaid' | 'soa'>('monitor')
  const [reportKpiData, setReportKpiData] = useState<any[]>([])
  const [monthlyDetailData, setMonthlyDetailData] = useState<any[]>([])
  const [exceptionAnalysisData, setExceptionAnalysisData] = useState<any>({})
  const [unpaidPoData, setUnpaidPoData] = useState<any>({})
  const [soaReportData, setSoaReportData] = useState<any>({})

  useEffect(() => {
    api.archive.getReportKpi().then(setReportKpiData)
    api.archive.getMonthly().then(setMonthlyDetailData)
    api.archive.getException().then(setExceptionAnalysisData)
    api.archive.getUnpaidPo().then(setUnpaidPoData)
    api.archive.getSoaReport().then(setSoaReportData)
  }, [])

  const tabs = [
    { id: 'monitor' as const, labelZh: '发票处理监控' },
    { id: 'exception' as const, labelZh: '异常分析' },
    { id: 'unpaid' as const, labelZh: '未付款PO监控' },
    { id: 'soa' as const, labelZh: '供应商对账报表' },
  ]

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                activeTab === tab.id ? 'bg-primary text-white' : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              )}
            >
              {tab.labelZh}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">
            <RefreshCw size={14} />
            刷新
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 text-sm text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50 transition-colors">
            <Download size={14} />
            导出
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {activeTab === 'monitor' && <MonitorTab reportKpiData={reportKpiData} monthlyDetailData={monthlyDetailData} />}
        {activeTab === 'exception' && <ExceptionTab data={exceptionAnalysisData} />}
        {activeTab === 'unpaid' && <UnpaidTab data={unpaidPoData} />}
        {activeTab === 'soa' && <SoaReportTab data={soaReportData} />}
      </div>
    </div>
  )
}

function MonitorTab({ reportKpiData, monthlyDetailData }: { reportKpiData: any[]; monthlyDetailData: any[] }) {
  if (!reportKpiData.length) return <div className="p-4 text-text-muted text-sm">加载中...</div>
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-3">
        {reportKpiData.map((kpi) => (
          <div key={kpi.id} className="bg-white rounded-xl shadow-sm border border-border-light p-4">
            <div className="text-[10px] text-text-muted mb-1">{kpi.labelZh}</div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-text-primary">{kpi.value}</span>
              <span className="text-[10px] text-text-muted">{kpi.unit}</span>
            </div>
            <div className={cn('flex items-center gap-1 mt-1 text-[10px]', kpi.trend > 0 ? (kpi.id === 'kpi-4' ? 'text-red-500' : 'text-green-500') : (kpi.id === 'kpi-3' || kpi.id === 'kpi-4' ? 'text-green-500' : 'text-red-500'))}>
              {kpi.trend > 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {kpi.trend > 0 ? '+' : ''}{kpi.trend}% vs上月
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4">
          <div className="text-xs font-medium text-text-primary mb-3">处理量趋势</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <Tooltip contentStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="processed" stroke="#B01F33" fill="#B01F33" fillOpacity={0.1} name="处理量" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4">
          <div className="text-xs font-medium text-text-primary mb-3">月度对比</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyCompareData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <Tooltip contentStyle={{ fontSize: 11 }} />
              <Legend wrapperStyle={{ fontSize: 10 }} />
              <Bar dataKey="received" fill="#B01F33" name="收到" radius={[2, 2, 0, 0]} />
              <Bar dataKey="processed" fill="#B01F3340" name="处理" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4">
          <div className="text-xs font-medium text-text-primary mb-3">OCR/AI准确率趋势</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <YAxis domain={[80, 100]} tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <Tooltip contentStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="ocrRate" stroke="#00b42a" fill="#00b42a" fillOpacity={0.1} name="OCR准确率" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light overflow-hidden">
        <div className="px-5 py-3 border-b border-border-light">
          <span className="text-sm font-medium text-text-primary">月度明细</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border-light bg-gray-50/50">
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">月份</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">收到量</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">处理量</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">过账量</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">处理率</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">异常数</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">平均天数</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">OCR准确率</th>
              </tr>
            </thead>
            <tbody>
              {monthlyDetailData.map((row) => (
                <tr key={row.month} className="border-b border-border-light last:border-0 hover:bg-gray-50">
                  <td className="px-4 py-2.5 text-text-primary text-center">{row.month}</td>
                  <td className="px-4 py-2.5 text-text-primary text-center">{row.received}</td>
                  <td className="px-4 py-2.5 text-text-primary text-center">{row.processed}</td>
                  <td className="px-4 py-2.5 text-text-primary text-center">{row.posted}</td>
                  <td className="px-4 py-2.5 text-text-primary text-center">{row.rate}%</td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={cn('inline-flex px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap', row.exceptions > 5 ? 'bg-amber-50 text-amber-600' : 'bg-green-50 text-green-600')}>{row.exceptions}</span>
                  </td>
                  <td className="px-4 py-2.5 text-text-primary text-center">{row.avgDays}</td>
                  <td className="px-4 py-2.5 text-center">
                    <span className="text-green-600 font-medium">{row.ocrRate}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function ExceptionTab({ data: exceptionAnalysisData }: { data: any }) {
  const data = exceptionAnalysisData
  if (!data?.byType) return <div className="p-4 text-text-muted text-sm">加载中...</div>
  const slaPercent = data.sla?.current ?? 0

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4">
          <div className="text-xs font-medium text-text-primary mb-3">异常类型分布</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={data.byType} dataKey="value" nameKey="nameZh" cx="50%" cy="50%" outerRadius={70} label={false}>
                {data.byType.map((item, idx) => (
                  <Cell key={idx} fill={item.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {data.byType.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1 text-[10px] text-text-muted">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                {item.nameZh} {item.value}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4">
          <div className="text-xs font-medium text-text-primary mb-3">SLA达标率</div>
          <div className="flex flex-col items-center justify-center h-[220px]">
            <div className="relative w-36 h-36">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#f0f0f0" strokeWidth="10" />
                <circle
                  cx="60" cy="60" r="50" fill="none"
                  stroke={slaPercent >= data.sla.target ? '#00b42a' : '#F5A623'}
                  strokeWidth="10"
                  strokeDasharray={`${(slaPercent / 100) * 314} 314`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-text-primary">{slaPercent}%</span>
                <span className="text-[10px] text-text-muted">目标 {data.sla.target}%</span>
              </div>
            </div>
            <div className="mt-2 text-xs text-text-secondary">
              {data.sla.withinSla}/{data.sla.total} 笔在SLA内
            </div>
            <div className={cn('text-xs font-medium mt-1', slaPercent >= data.sla.target ? 'text-green-600' : 'text-amber-600')}>
              {slaPercent >= data.sla.target ? '✓ 达标' : '⚠ 未达标'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4">
          <div className="text-xs font-medium text-text-primary mb-3">部门分布</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data.byDept} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <YAxis dataKey="deptZh" type="category" tick={{ fontSize: 10 }} stroke="#9CA3AF" width={60} />
              <Tooltip contentStyle={{ fontSize: 11 }} />
              <Bar dataKey="count" fill="#B01F33" name="异常数" radius={[0, 2, 2, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light p-4">
        <div className="text-xs font-medium text-text-primary mb-3">异常趋势</div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data.trend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="#9CA3AF" />
            <YAxis tick={{ fontSize: 10 }} stroke="#9CA3AF" />
            <Tooltip contentStyle={{ fontSize: 11 }} />
            <Legend wrapperStyle={{ fontSize: 10 }} />
            <Line type="monotone" dataKey="price" stroke="#B01F33" name="价格差异" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="quantity" stroke="#E85D75" name="数量差异" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="invalid" stroke="#F5A623" name="PO无效" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="tax" stroke="#7B61FF" name="税率差异" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="confidence" stroke="#3498DB" name="信心过低" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function UnpaidTab({ data: unpaidPoData }: { data: any }) {
  const data = unpaidPoData

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-3">
        {data.kpis.map((kpi) => (
          <div key={kpi.id} className="bg-white rounded-xl shadow-sm border border-border-light p-4">
            <div className="text-[10px] text-text-muted mb-1">{kpi.labelZh}</div>
            <div className="text-xl font-bold text-text-primary">{kpi.value}</div>
            <div className={cn('flex items-center gap-1 mt-1 text-[10px]', kpi.trend > 0 ? 'text-red-500' : 'text-green-500')}>
              {kpi.trend > 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {kpi.trend > 0 ? '+' : ''}{kpi.trend}% vs上月
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4">
          <div className="text-xs font-medium text-text-primary mb-3">账龄分布</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={data.aging} dataKey="value" nameKey="rangeZh" cx="50%" cy="50%" outerRadius={70} label={false}>
                {data.aging.map((item, idx) => (
                  <Cell key={idx} fill={item.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {data.aging.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1 text-[10px] text-text-muted">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                {item.rangeZh} {item.value}笔
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4">
          <div className="text-xs font-medium text-text-primary mb-3">账龄趋势</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data.agingTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <Tooltip contentStyle={{ fontSize: 11 }} />
              <Legend wrapperStyle={{ fontSize: 10 }} />
              <Bar dataKey="d0_30" stackId="a" fill="#00b42a" name="0-30天" />
              <Bar dataKey="d31_60" stackId="a" fill="#3498DB" name="31-60天" />
              <Bar dataKey="d61_90" stackId="a" fill="#F5A623" name="61-90天" />
              <Bar dataKey="d90plus" stackId="a" fill="#B01F33" name="90天+" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light">
        <div className="px-5 py-3 border-b border-border-light flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <span className="text-sm font-medium text-text-primary">风险列表</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border-light bg-gray-50/50">
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-left">PO号</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-left">供应商</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">金额</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">账龄天数</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">风险等级</th>
              </tr>
            </thead>
            <tbody>
              {data.riskList.map((item, idx) => (
                <tr key={idx} className="border-b border-border-light hover:bg-gray-50">
                  <td className="px-4 py-2.5 text-primary font-medium">{item.poNo}</td>
                  <td className="px-4 py-2.5">{item.supplierZh}</td>
                  <td className="px-4 py-2.5 text-center">{item.amount}</td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={cn('text-xs font-medium', item.agingDays > 60 ? 'text-red-600' : item.agingDays > 30 ? 'text-amber-600' : 'text-text-primary')}>
                      {item.agingDays}天
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={cn(
                      'text-xs px-2 py-0.5 rounded-full font-medium',
                      item.riskLevel === 'high' ? 'bg-red-50 text-red-600' :
                      item.riskLevel === 'medium' ? 'bg-amber-50 text-amber-600' :
                      'bg-green-50 text-green-600'
                    )}>
                      {item.riskLevel === 'high' ? '高' : item.riskLevel === 'medium' ? '中' : '低'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function SoaReportTab({ data: soaReportData }: { data: any }) {
  const data = soaReportData
  if (!data?.summary) return <div className="p-4 text-text-muted text-sm">加载中...</div>

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4">
          <div className="text-xs font-medium text-text-primary mb-3">对账状态分布</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={data.summary} dataKey="value" nameKey="labelZh" cx="50%" cy="50%" outerRadius={70} label={false}>
                {data.summary.map((item, idx) => (
                  <Cell key={idx} fill={item.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {data.summary.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1 text-[10px] text-text-muted">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                {item.labelZh} {item.value}笔
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4">
          <div className="text-xs font-medium text-text-primary mb-3">差异类型分布</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={data.diffTypes} dataKey="value" nameKey="nameZh" cx="50%" cy="50%" outerRadius={70} label={false}>
                {data.diffTypes.map((item, idx) => (
                  <Cell key={idx} fill={item.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {data.diffTypes.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1 text-[10px] text-text-muted">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                {item.nameZh} {item.value}笔
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-border-light p-4">
          <div className="text-xs font-medium text-text-primary mb-3">对账趋势</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data.trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 10 }} stroke="#9CA3AF" />
              <Tooltip contentStyle={{ fontSize: 11 }} />
              <Legend wrapperStyle={{ fontSize: 10 }} />
              <Bar dataKey="matched" stackId="a" fill="#00b42a" name="已匹配" />
              <Bar dataKey="diff" stackId="a" fill="#F5A623" name="有差异" />
              <Bar dataKey="missing" stackId="a" fill="#B01F33" name="缺失" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light overflow-hidden">
        <div className="px-5 py-3 border-b border-border-light">
          <span className="text-sm font-medium text-text-primary">对账明细</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border-light bg-gray-50/50">
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-left">供应商</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">期间</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">系统金额</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">SOA金额</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">差异</th>
                <th className="px-4 py-2.5 text-xs font-medium text-text-muted text-center">状态</th>
              </tr>
            </thead>
            <tbody>
              {data.details.map((item, idx) => (
                <tr key={idx} className="border-b border-border-light hover:bg-gray-50">
                  <td className="px-4 py-2.5 text-text-primary font-medium">{item.supplierZh}</td>
                  <td className="px-4 py-2.5 text-text-secondary text-center">{item.period}</td>
                  <td className="px-4 py-2.5 text-text-primary text-center">{item.systemTotal}</td>
                  <td className="px-4 py-2.5 text-text-primary text-center">{item.soaTotal}</td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={cn('font-medium', item.status === 'has_diff' ? 'text-red-600' : item.status === 'missing' ? 'text-amber-600' : 'text-text-muted')}>
                      {item.diff}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <span className={cn(
                      'text-xs px-2 py-0.5 rounded-full font-medium',
                      item.status === 'matched' ? 'bg-green-50 text-green-600' :
                      item.status === 'has_diff' ? 'bg-amber-50 text-amber-600' :
                      'bg-red-50 text-red-600'
                    )}>
                      {item.status === 'matched' ? '已匹配' : item.status === 'has_diff' ? '有差异' : '缺失'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
