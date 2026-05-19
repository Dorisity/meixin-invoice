const BASE = import.meta.env.VITE_API_URL || '/api'

async function request(url, options = {}) {
  const res = await fetch(`${BASE}${url}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }))
    throw new Error(err.error || res.statusText)
  }
  return res.json()
}

export const api = {
  dashboard: {
    getKpi: () => request('/dashboard/kpi'),
    getStats: () => request('/dashboard/stats'),
    getRecent: () => request('/dashboard/recent'),
  },
  inbox: {
    getTabs: () => request('/inbox/tabs'),
    getInvoices: (params = '') => request(`/inbox${params ? '?' + params : ''}`),
    getInvoice: (id) => request(`/invoices/${id}`),
    updateStatus: (id, status) => request(`/invoices/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  },
  processing: {
    getClassify: () => request('/processing/classify'),
    confirmClassify: (id, classifyType) => request(`/processing/classify/${id}`, { method: 'PATCH', body: JSON.stringify({ classifyType }) }),
    getCorrection: () => request('/processing/correction'),
    submitCorrection: (id, data) => request(`/processing/correction/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    getMatch: () => request('/processing/match'),
    confirmMatch: (id, matchStatus) => request(`/processing/match/${id}`, { method: 'PATCH', body: JSON.stringify({ matchStatus }) }),
    getApproval: () => request('/processing/approval'),
    approve: (id) => request(`/processing/approval/${id}/approve`, { method: 'POST' }),
    reject: (id, reason) => request(`/processing/approval/${id}/reject`, { method: 'POST', body: JSON.stringify({ reason }) }),
  },
  posting: {
    getPending: () => request('/posting/pending'),
    retry: (id) => request(`/posting/pending/${id}/retry`, { method: 'POST' }),
    getSoa: () => request('/posting/soa'),
    getSoaDiffs: (id) => request(`/posting/soa/${id}/diffs`),
  },
  nonpo: {
    getList: () => request('/non-po'),
    update: (id, data) => request(`/non-po/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  },
  archive: {
    getInvoices: (params = '') => request(`/archive/invoices${params ? '?' + params : ''}`),
    getReportKpi: () => request('/archive/reports/kpi'),
    getMonthly: () => request('/archive/reports/monthly'),
    getException: () => request('/archive/reports/exception'),
    getUnpaidPo: () => request('/archive/reports/unpaid-po'),
    getSoaReport: () => request('/archive/reports/soa'),
    getAudit: (params = '') => request(`/archive/audit${params ? '?' + params : ''}`),
  },
  settings: {
    getSuppliers: () => request('/settings/suppliers'),
    addSupplier: (data) => request('/settings/suppliers', { method: 'POST', body: JSON.stringify(data) }),
    updateSupplier: (id, data) => request(`/settings/suppliers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    getTemplates: () => request('/settings/templates'),
    getMatchRules: () => request('/settings/match-rules'),
    updateMatchRule: (id, data) => request(`/settings/match-rules/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    getUsers: () => request('/settings/users'),
    updateUser: (id, data) => request(`/settings/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    getMarketRules: () => request('/settings/market-rules'),
    updateMarketRule: (id, data) => request(`/settings/market-rules/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    getRisk: () => request('/settings/risk'),
    updateRisk: (data) => request('/settings/risk', { method: 'PUT', body: JSON.stringify(data) }),
    getDataSources: () => request('/settings/datasources'),
    updateDataSource: (id, data) => request(`/settings/datasources/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    getExceptionRoutes: () => request('/settings/exception-routes'),
    updateExceptionRoute: (id, data) => request(`/settings/exception-routes/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    getIntegrations: () => request('/settings/integrations'),
    getFailedQueue: () => request('/settings/failed-queue'),
    getSla: () => request('/settings/sla'),
    updateSlaRule: (id, data) => request(`/settings/sla-rules/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  },
  aiTraining: {
    getReviews: () => request('/ai-training/reviews'),
    updateReview: (id, status) => request(`/ai-training/reviews/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
    getKnowledge: () => request('/ai-training/knowledge'),
    getJobs: () => request('/ai-training/jobs'),
    triggerJob: (data) => request('/ai-training/jobs/trigger', { method: 'POST', body: JSON.stringify(data) }),
    getChat: () => request('/ai-training/chat'),
    sendChat: (data) => request('/ai-training/chat', { method: 'POST', body: JSON.stringify(data) }),
  },
}
