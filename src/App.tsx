import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MainLayout } from '@/components/layout/mainlayout'
import DashboardPage from '@/pages/dashboard'
import InboxPage from '@/pages/inbox'
import ProcessingPage from '@/pages/processing'
import PostingPage from '@/pages/posting'
import NonPoPage from '@/pages/non-po'
import ArchivePage from '@/pages/archive'
import SettingsPage from '@/pages/settings'
import AiTrainingPage from '@/pages/ai-training'

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/inbox" element={<InboxPage />} />
          <Route path="/processing/*" element={<ProcessingPage />} />
          <Route path="/posting/*" element={<PostingPage />} />
          <Route path="/non-po" element={<NonPoPage />} />
          <Route path="/archive/*" element={<ArchivePage />} />
          <Route path="/settings/*" element={<SettingsPage />} />
          <Route path="/ai-training/*" element={<AiTrainingPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}
