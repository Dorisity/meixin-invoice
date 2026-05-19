import { useState } from 'react'
import { sidebarMenuData } from '@/data/sidebarMenu'
import { useNavigate, useLocation } from 'react-router-dom'
import { cn } from '@/utils/cn'
import type { SidebarMenuItem } from '@/types'
import {
  LayoutDashboard,
  Inbox,
  Cog,
  BookOpen,
  Archive,
  Settings,
  Brain,
  Layers,
  PenLine,
  GitCompareArrows,
  ShieldCheck,
  Send,
  FileText,
  Scale,
  Search,
  BarChart3,
  ClipboardList,
  Building2,
  Sliders,
  Users,
  Globe,
  ShieldAlert,
  Database,
  Route,
  Activity,
  FileCheck,
  BookMarked,
  Zap,
  MessageSquare,
  Clock,
  ChevronDown,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Inbox,
  Cog,
  BookOpen,
  Archive,
  Settings,
  Brain,
  Layers,
  PenLine,
  GitCompareArrows,
  ShieldCheck,
  Send,
  FileText,
  Scale,
  Search,
  BarChart3,
  ClipboardList,
  Building2,
  Sliders,
  Users,
  Globe,
  ShieldAlert,
  Database,
  Route,
  Activity,
  FileCheck,
  BookMarked,
  Zap,
  MessageSquare,
  Clock,
}

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set(['processing', 'dashboard']))

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const isActive = (item: SidebarMenuItem) => {
    if (item.children) {
      return item.children.some((child) => location.pathname === child.path)
    }
    return location.pathname === item.path
  }

  const renderMenuItem = (item: SidebarMenuItem, isChild = false) => {
    const Icon = iconMap[item.icon]
    const active = isActive(item)
    const hasChildren = item.children && item.children.length > 0
    const expanded = expandedItems.has(item.id)

    return (
      <div key={item.id}>
        <button
          onClick={() => {
            if (hasChildren) {
              toggleExpand(item.id)
            } else {
              navigate(item.path)
            }
          }}
          title={item.descZh}
          className={cn(
            'w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors relative',
            isChild ? 'pl-11' : '',
            active
              ? 'text-primary font-medium'
              : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
          )}
        >
          {active && (
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-primary rounded-r" />
          )}
          {Icon && <Icon size={18} strokeWidth={active ? 2 : 1.5} />}
          <span className="flex-1 text-left truncate">
            {item.labelZh}
          </span>
          {hasChildren && (
            <ChevronDown
              size={14}
              className={cn(
                'transition-transform duration-200',
                expanded ? 'rotate-180' : ''
              )}
            />
          )}
        </button>
        {hasChildren && expanded && (
          <div className="mt-0.5">
            {item.children!.map((child) => renderMenuItem(child, true))}
          </div>
        )}
      </div>
    )
  }

  return (
    <aside
      className={cn(
        'w-64 bg-white border-r border-border h-screen flex flex-col overflow-hidden flex-shrink-0',
        className
      )}
    >
      <div className="h-16 flex items-center px-5 border-b border-border flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">MX</span>
          </div>
          <div>
            <div className="text-sm font-semibold text-text-primary leading-tight">
              美心AI-OCR
            </div>
            <div className="text-[10px] text-text-muted leading-tight">
              发票匹配
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-3">
        {sidebarMenuData.map((item) => renderMenuItem(item))}
      </nav>

      <div className="border-t border-border p-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-xs font-medium">AP</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-text-primary truncate">
              张明
            </div>
            <div className="text-[10px] text-text-muted truncate">
              AP处理员
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
