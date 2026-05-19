import { Routes, Route, Navigate } from 'react-router-dom'
import { ReviewRecordsTab } from './components/ReviewRecordsTab'
import { KnowledgeBaseTab } from './components/KnowledgeBaseTab'
import { ModelTrainingTab } from './components/ModelTrainingTab'
import { ChatWorkflowTab } from './components/ChatWorkflowTab'

export default function AiTrainingPage() {
  return (
    <Routes>
      <Route index element={<Navigate to="review-records" replace />} />
      <Route path="review-records" element={<ReviewRecordsTab />} />
      <Route path="knowledge-base" element={<KnowledgeBaseTab />} />
      <Route path="model-training" element={<ModelTrainingTab />} />
      <Route path="chat-workflow" element={<ChatWorkflowTab />} />
    </Routes>
  )
}
