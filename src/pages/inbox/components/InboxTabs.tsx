import { cn } from '@/utils/cn'
import type { InboxTab, InboxTabId } from '@/types'

interface InboxTabsProps {
  tabs: InboxTab[]
  activeTab: InboxTabId
  onTabChange: (tabId: InboxTabId) => void
}

export function InboxTabs({ tabs, activeTab, onTabChange }: InboxTabsProps) {
  return (
    <div className="flex border-b border-border-light">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            'px-5 py-3 text-sm font-medium transition-colors relative whitespace-nowrap',
            activeTab === tab.id
              ? 'text-primary'
              : 'text-text-secondary hover:text-text-primary'
          )}
        >
          <span>
            {tab.labelZh}
          </span>
          <span
            className={cn(
              'ml-2 inline-flex items-center justify-center px-1.5 py-0.5 text-xs rounded-full min-w-[20px]',
              activeTab === tab.id
                ? 'bg-primary/10 text-primary'
                : 'bg-gray-100 text-text-muted'
            )}
          >
            {tab.count}
          </span>
          {activeTab === tab.id && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
      ))}
    </div>
  )
}
