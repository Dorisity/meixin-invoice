import { Routes, Route, Navigate } from 'react-router-dom'
import { QueryTab } from './components/QueryTab'
import { ReportsTab } from './components/ReportsTab'
import { AuditTab } from './components/AuditTab'

export default function ArchivePage() {
  return (
    <Routes>
      <Route index element={<Navigate to="query" replace />} />
      <Route path="query" element={<QueryTab />} />
      <Route path="reports" element={<ReportsTab />} />
      <Route path="audit" element={<AuditTab />} />
    </Routes>
  )
}
