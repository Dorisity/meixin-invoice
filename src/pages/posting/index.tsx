import { Routes, Route, Navigate } from 'react-router-dom'
import { PendingPostingTab } from './components/PendingPostingTab'
import { SoaTab } from './components/SoaTab'

export default function PostingPage() {
  return (
    <Routes>
      <Route index element={<Navigate to="pending" replace />} />
      <Route path="pending" element={<PendingPostingTab />} />
      <Route path="soa" element={<SoaTab />} />
    </Routes>
  )
}
