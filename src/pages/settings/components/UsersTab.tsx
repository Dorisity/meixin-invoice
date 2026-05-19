import { useState, useEffect, useMemo } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { SystemUser } from '@/types'

const allRoles = [
  { id: 'role-ap', labelZh: 'AP处理员', labelEn: 'AP Processor' },
  { id: 'role-ap-reviewer', labelZh: 'AP审核员', labelEn: 'AP Reviewer' },
  { id: 'role-fin-mgr', labelZh: '财务主管', labelEn: 'Finance Manager' },
  { id: 'role-buyer', labelZh: '采购部门', labelEn: 'Buyer' },
  { id: 'role-admin', labelZh: '系统管理员', labelEn: 'System Admin' },
  { id: 'role-ai', labelZh: 'AI训练员', labelEn: 'AI Trainer' },
]
import { RefreshCw, Search, Shield, MapPin, ClipboardList, X, Check } from 'lucide-react'

export function UsersTab() {
  const [users, setUsers] = useState<SystemUser[]>([])

  useEffect(() => { api.settings.getUsers().then(setUsers) }, [])
  const [searchText, setSearchText] = useState('')
  const [syncing, setSyncing] = useState(false)
  const [roleModalUser, setRoleModalUser] = useState<SystemUser | null>(null)
  const [selectedRoles, setSelectedRoles] = useState<string[]>([])
  const [permModalUser, setPermModalUser] = useState<SystemUser | null>(null)
  const [permForm, setPermForm] = useState({ permissionZh: '', permissionEn: '' })

  const filteredUsers = useMemo(() => {
    if (!searchText) return users
    const lower = searchText.toLowerCase()
    return users.filter(
      u =>
        u.username.toLowerCase().includes(lower) ||
        u.nameZh.includes(searchText) ||
        u.nameEn.toLowerCase().includes(lower) ||
        u.email.toLowerCase().includes(lower)
    )
  }, [users, searchText])

  const handleSync = () => {
    setSyncing(true)
    setTimeout(() => setSyncing(false), 2000)
  }

  const openRoleModal = (user: SystemUser) => {
    setRoleModalUser(user)
    setSelectedRoles(user.roles.map(r => r.id))
  }

  const saveRoles = () => {
    if (!roleModalUser) return
    const newRoles = allRoles.filter(r => selectedRoles.includes(r.id))
    setUsers(prev => prev.map(u => (u.id === roleModalUser.id ? { ...u, roles: newRoles } : u)))
    setRoleModalUser(null)
  }

  const openPermModal = (user: SystemUser) => {
    setPermModalUser(user)
    setPermForm({ permissionZh: user.dataPermissionZh, permissionEn: user.dataPermissionEn })
  }

  const savePerm = () => {
    if (!permModalUser) return
    setUsers(prev =>
      prev.map(u =>
        u.id === permModalUser.id
          ? { ...u, dataPermissionZh: permForm.permissionZh, dataPermissionEn: permForm.permissionEn }
          : u
      )
    )
    setPermModalUser(null)
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-end">
        <button
          onClick={handleSync}
          disabled={syncing}
          className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark disabled:opacity-50"
        >
          <RefreshCw className={cn('w-4 h-4', syncing && 'animate-spin')} />
          {syncing ? '同步中...' : '同步LDAP'}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light">
        <div className="p-4 border-b border-border-light">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              placeholder="搜索用户名/姓名/邮箱..."
              className="w-full pl-9 pr-3 py-2 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-text-muted">
                <th className="text-left px-4 py-3 font-medium">用户名</th>
                <th className="text-left px-4 py-3 font-medium">姓名</th>
                <th className="text-left px-4 py-3 font-medium">部门</th>
                <th className="text-left px-4 py-3 font-medium">邮箱</th>
                <th className="text-left px-4 py-3 font-medium">角色</th>
                <th className="text-left px-4 py-3 font-medium">数据权限</th>
                <th className="text-left px-4 py-3 font-medium">状态</th>
                <th className="text-left px-4 py-3 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id} className="border-t border-border-light hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs">{user.username}</td>
                  <td className="px-4 py-3"><div className="text-text-primary">{user.nameZh}</div></td>
                  <td className="px-4 py-3"><div className="text-text-secondary">{user.departmentZh}</div></td>
                  <td className="px-4 py-3 text-xs text-text-secondary">{user.email}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {user.roles.map(role => (
                        <span key={role.id} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded whitespace-nowrap">{role.labelZh}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-text-secondary">{user.dataPermissionZh}</td>
                  <td className="px-4 py-3">
                    <span className={cn('text-xs px-2 py-0.5 rounded', user.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600')}>
                      {user.statusLabelZh}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => openRoleModal(user)} className="flex items-center gap-1 text-primary hover:bg-red-50 px-2 py-1 rounded text-xs" title="分配角色">
                        <Shield className="w-3 h-3" />角色
                      </button>
                      <button onClick={() => openPermModal(user)} className="flex items-center gap-1 text-blue-600 hover:bg-blue-50 px-2 py-1 rounded text-xs" title="配置权限">
                        <MapPin className="w-3 h-3" />权限
                      </button>
                      <button className="flex items-center gap-1 text-text-muted hover:bg-gray-100 px-2 py-1 rounded text-xs" title="查看审计">
                        <ClipboardList className="w-3 h-3" />审计
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border-light">
          <span className="text-xs text-text-muted">共 {filteredUsers.length} 条</span>
        </div>
      </div>

      {roleModalUser && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setRoleModalUser(null)}>
          <div className="bg-white rounded-xl shadow-xl w-[480px] max-h-[80vh] overflow-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-border-light">
              <h3 className="font-semibold text-text-primary">分配角色</h3>
              <button onClick={() => setRoleModalUser(null)} className="text-text-muted hover:text-text-primary"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5">
              <div className="mb-4">
                <span className="text-sm text-text-secondary">用户：</span>
                <span className="text-sm font-medium text-text-primary">{roleModalUser.nameZh}</span>
              </div>
              <div className="space-y-3">
                {allRoles.map(role => (
                  <label key={role.id} className="flex items-center gap-3 p-3 rounded-lg border border-border-light hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedRoles.includes(role.id)}
                      onChange={e => {
                        if (e.target.checked) setSelectedRoles(prev => [...prev, role.id])
                        else setSelectedRoles(prev => prev.filter(r => r !== role.id))
                      }}
                      className="w-4 h-4 accent-primary"
                    />
                    <div>
                      <div className="text-sm font-medium text-text-primary">{role.labelZh}</div>
                      <div className="text-xs text-text-muted">{role.labelEn}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-border-light">
              <button onClick={() => setRoleModalUser(null)} className="px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50">取消</button>
              <button onClick={saveRoles} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark"><Check className="w-4 h-4" />保存</button>
            </div>
          </div>
        </div>
      )}

      {permModalUser && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setPermModalUser(null)}>
          <div className="bg-white rounded-xl shadow-xl w-[480px]" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-border-light">
              <h3 className="font-semibold text-text-primary">配置数据权限</h3>
              <button onClick={() => setPermModalUser(null)} className="text-text-muted hover:text-text-primary"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <span className="text-sm text-text-secondary">用户：</span>
                <span className="text-sm font-medium text-text-primary">{permModalUser.nameZh}</span>
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-2">可见市场范围</label>
                <div className="flex flex-wrap gap-2">
                  {['全部市场', '新加坡', '泰国', '越南', '柬埔寨', '老挝'].map(market => (
                    <button
                      key={market}
                      onClick={() => setPermForm(prev => ({
                        ...prev,
                        permissionZh: market === '全部市场' ? '全部市场' : prev.permissionZh.includes(market) ? prev.permissionZh : market,
                        permissionEn: market === '全部市场' ? 'All Markets' : prev.permissionEn,
                      }))}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-xs border transition-colors',
                        permForm.permissionZh === market || (market !== '全部市场' && permForm.permissionZh.includes(market))
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-border-light text-text-secondary hover:bg-gray-50'
                      )}
                    >
                      {market}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-border-light">
              <button onClick={() => setPermModalUser(null)} className="px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50">取消</button>
              <button onClick={savePerm} className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark"><Check className="w-4 h-4" />保存</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
