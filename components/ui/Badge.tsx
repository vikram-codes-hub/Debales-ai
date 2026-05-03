type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'indigo'

const variants: Record<BadgeVariant, string> = {
  default: 'bg-gray-700 text-gray-300',
  success: 'bg-green-900/50 text-green-400',
  warning: 'bg-yellow-900/50 text-yellow-400',
  error: 'bg-red-900/50 text-red-400',
  indigo: 'bg-indigo-900/50 text-indigo-400'
}

export default function Badge({
  children,
  variant = 'default'
}: {
  children: React.ReactNode
  variant?: BadgeVariant
}) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${variants[variant]}`}>
      {children}
    </span>
  )
}