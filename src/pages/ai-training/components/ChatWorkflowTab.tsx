import { useState, useRef, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { api } from '@/services/api'
import type { ChatMessage } from '@/types'
import { Send, Trash2, Check, RotateCcw, Bot, User, Sparkles } from 'lucide-react'

export function ChatWorkflowTab() {
  const [messages, setMessages] = useState<ChatMessage[]>([])

  useEffect(() => { api.aiTraining.getChat().then(setMessages) }, [])
  const [inputText, setInputText] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [pendingConfig, setPendingConfig] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!inputText.trim() || isProcessing) return

    const userMsg: ChatMessage = {
      id: `chat-${Date.now()}`,
      role: 'user',
      contentZh: inputText,
      contentEn: inputText,
      timestamp: new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
    }

    setMessages(prev => [...prev, userMsg])
    setInputText('')
    setIsProcessing(true)

    setTimeout(() => {
      const responses: ChatMessage[] = [
        {
          id: `chat-${Date.now() + 1}`,
          role: 'assistant',
          contentZh: '已根据您的描述生成配置方案，请查看下方预览并确认是否应用。',
          contentEn: 'Configuration generated based on your description. Please review below and confirm.',
          timestamp: new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
          configPreview: JSON.stringify({
            type: 'custom_rule',
            description: inputText,
            conditions: [{ field: 'amount', operator: '>', value: 50000 }],
            actions: [{ type: 'route', target: 'ap_team' }],
          }, null, 2),
        },
      ]
      setMessages(prev => [...prev, ...responses])
      setPendingConfig(responses[0].configPreview || null)
      setIsProcessing(false)
    }, 1500)
  }

  const handleConfirm = () => {
    setPendingConfig(null)
    setMessages(prev => [
      ...prev,
      {
        id: `chat-${Date.now()}`,
        role: 'assistant',
        contentZh: '✓ 配置已成功应用到系统。',
        contentEn: '✓ Configuration has been successfully applied.',
        timestamp: new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
      },
    ])
  }

  const handleRollback = () => {
    setPendingConfig(null)
    setMessages(prev => [
      ...prev,
      {
        id: `chat-${Date.now()}`,
        role: 'assistant',
        contentZh: '已回滚到生成前的状态，配置未应用。',
        contentEn: 'Rolled back to pre-generation state. Configuration not applied.',
        timestamp: new Date().toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
      },
    ])
  }

  const handleClear = () => {
    setMessages([])
    setPendingConfig(null)
  }

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-end mb-4">
        <button
          onClick={handleClear}
          className="flex items-center gap-1.5 px-4 py-2 border border-border-light rounded-lg text-sm text-text-secondary hover:bg-gray-50"
        >
          <Trash2 className="w-4 h-4" />
          清空
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border-light flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <Sparkles className="w-10 h-10 text-primary/30 mx-auto mb-3" />
              <div className="text-sm text-text-secondary">输入自然语言描述，AI将自动生成配置</div>
              <div className="mt-4 space-y-2 max-w-md mx-auto">
                {[
                  '创建规则：金额超过50000时自动路由到AP组',
                  '修改越南市场的匹配容差配置',
                  '添加新的异常路由规则',
                ].map((hint, i) => (
                  <button
                    key={i}
                    onClick={() => setInputText(hint)}
                    className="block w-full text-left text-xs px-3 py-2 border border-border-light rounded-lg hover:bg-gray-50 text-text-secondary"
                  >
                    💡 {hint}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map(msg => (
            <div key={msg.id} className={cn('flex gap-3', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
              )}
              <div className={cn(
                'max-w-[70%] rounded-xl px-4 py-3',
                msg.role === 'user'
                  ? 'bg-primary text-white'
                  : 'bg-gray-50 text-text-primary'
              )}>
                <div className="text-sm whitespace-pre-wrap">{msg.contentZh}</div>
                {msg.configPreview && (
                  <div className="mt-3 bg-gray-900 text-green-400 rounded-lg p-3 font-mono text-xs overflow-x-auto">
                    <pre>{msg.configPreview}</pre>
                  </div>
                )}
                <div className={cn(
                  'text-[10px] mt-1',
                  msg.role === 'user' ? 'text-white/60' : 'text-text-muted'
                )}>
                  {msg.timestamp}
                </div>
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
              )}
            </div>
          ))}

          {isProcessing && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary" />
              </div>
              <div className="bg-gray-50 rounded-xl px-4 py-3">
                <div className="flex items-center gap-2 text-sm text-text-muted">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  AI正在生成配置...
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {pendingConfig && (
          <div className="px-5 py-3 border-t border-border-light bg-amber-50/50 flex items-center gap-3">
            <span className="text-xs text-amber-700">配置待确认</span>
            <div className="flex items-center gap-2 ml-auto">
              <button
                onClick={handleRollback}
                className="flex items-center gap-1 px-3 py-1.5 text-xs text-text-secondary bg-white border border-border rounded-lg hover:bg-gray-50"
              >
                <RotateCcw className="w-3 h-3" />
                回滚
              </button>
              <button
                onClick={handleConfirm}
                className="flex items-center gap-1 px-3 py-1.5 text-xs text-white bg-primary rounded-lg hover:bg-primary-dark"
              >
                <Check className="w-3 h-3" />
                确认应用
              </button>
            </div>
          </div>
        )}

        <div className="px-5 py-3 border-t border-border-light flex items-center gap-3">
          <input
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
            placeholder="输入自然语言描述..."
            className="flex-1 px-4 py-2.5 border border-border-light rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            disabled={isProcessing}
          />
          <button
            onClick={handleSend}
            disabled={!inputText.trim() || isProcessing}
            className="flex items-center gap-1.5 px-5 py-2.5 bg-primary text-white rounded-lg text-sm hover:bg-primary-dark disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            发送
          </button>
        </div>
      </div>
    </div>
  )
}
