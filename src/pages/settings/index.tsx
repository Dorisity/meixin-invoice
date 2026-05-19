import { Routes, Route, Navigate } from 'react-router-dom'
import { SupplierTab } from './components/SupplierTab'
import { MatchRulesTab } from './components/MatchRulesTab'
import { UsersTab } from './components/UsersTab'
import { MarketRulesTab } from './components/MarketRulesTab'
import { RiskControlTab } from './components/RiskControlTab'
import { DataSourceTab } from './components/DataSourceTab'
import { ExceptionRoutingTab } from './components/ExceptionRoutingTab'
import { IntegrationTab } from './components/IntegrationTab'
import { SlaConfigTab } from './components/SlaConfigTab'

export default function SettingsPage() {
  return (
    <Routes>
      <Route index element={<Navigate to="supplier" replace />} />
      <Route path="supplier" element={<SupplierTab />} />
      <Route path="match-rules" element={<MatchRulesTab />} />
      <Route path="users" element={<UsersTab />} />
      <Route path="market-rules" element={<MarketRulesTab />} />
      <Route path="risk" element={<RiskControlTab />} />
      <Route path="datasource" element={<DataSourceTab />} />
      <Route path="exception-routing" element={<ExceptionRoutingTab />} />
      <Route path="integration" element={<IntegrationTab />} />
      <Route path="sla" element={<SlaConfigTab />} />
    </Routes>
  )
}
