'use client'

import { StatsCard, IntegrationToggle, ConversationTable, ActivityFeed } from './widgets'
import { useUpdateIntegrations } from '@/lib/hooks/useIntegrations'
import type { WidgetType } from '@/types'

interface Widget {
  widgetType: WidgetType
  label: string
  order: number
}

interface Section {
  id: string
  title: string
  widgets: Widget[]
}

interface Stats {
  totalConversations: number
  totalMessages: number
  totalUsers: number
  recentConversations: any[]
}

interface Integrations {
  shopify: boolean
  crm: boolean
}

interface Props {
  sections: Section[]
  stats: Stats
  integrations: Integrations
  projectSlug: string
}

// Maps widget type → stats values for StatsCard
const STATS_MAP: Record<string, (stats: Stats) => number | string> = {
  'Total Conversations': s => s.totalConversations,
  'Total Messages':      s => s.totalMessages,
  'Active Users':        s => s.totalUsers
}

// Icons for stats cards
const STATS_ICONS: Record<string, string> = {
  'Total Conversations': '💬',
  'Total Messages':      '✉️',
  'Active Users':        '👥'
}

export default function DashboardRenderer({ sections, stats, integrations, projectSlug }: Props) {
  const updateMutation = useUpdateIntegrations(projectSlug)

  function handleToggle(key: 'shopify' | 'crm', value: boolean) {
    updateMutation.mutate({ ...integrations, [key]: value })
  }

  function renderWidget(widget: Widget, index: number) {
    switch (widget.widgetType) {
      case 'stats-card':
        return (
          <StatsCard
            key={index}
            label={widget.label}
            value={STATS_MAP[widget.label]?.(stats) ?? 0}
            icon={STATS_ICONS[widget.label]}
          />
        )

      case 'integration-toggle':
        return (
          <IntegrationToggle
            key={index}
            label={widget.label}
            projectSlug={projectSlug}
            integrations={integrations}
            onToggle={handleToggle}
            loading={updateMutation.isPending}
          />
        )

      case 'conversation-table':
        return (
          <ConversationTable
            key={index}
            label={widget.label}
            conversations={stats.recentConversations}
          />
        )

      case 'activity-feed':
        return (
          <ActivityFeed
            key={index}
            label={widget.label}
            conversations={stats.recentConversations}
          />
        )

      default:
        return null
    }
  }

  return (
    <div data-testid="dashboard-renderer" className="space-y-8">
      {sections.map(section => (
        <div key={section.id}>
          {/* Section Title */}
          <h2 className="text-white font-semibold text-base mb-4 pb-2 border-b border-gray-800">
            {section.title}
          </h2>

          {/* Widgets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...section.widgets]
              .sort((a, b) => a.order - b.order)
              .map((widget, i) => renderWidget(widget, i))
            }
          </div>
        </div>
      ))}
    </div>
  )
}