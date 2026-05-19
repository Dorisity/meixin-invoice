import { Routes, Route, Navigate } from 'react-router-dom'
import { ClassifyTab } from './components/ClassifyTab'
import { CorrectionTab } from './components/CorrectionTab'
import { MatchTab } from './components/MatchTab'
import { ApprovalTab } from './components/ApprovalTab'

export default function ProcessingPage() {
  return (
    <Routes>
      <Route index element={<Navigate to="classify" replace />} />
      <Route path="classify" element={<ClassifyTab />} />
      <Route path="correction" element={<CorrectionTab />} />
      <Route path="match" element={<MatchTab />} />
      <Route path="approval" element={<ApprovalTab />} />
    </Routes>
  )
}
