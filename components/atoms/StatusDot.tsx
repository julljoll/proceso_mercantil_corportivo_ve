'use client'

import { cn } from '@/lib/utils/cn'

const STATUS_COLORS = {
  activa: 'bg-green-500',
  inactiva: 'bg-gray-400',
  disuelta: 'bg-red-500',
  liquidacion: 'bg-yellow-500',
  suspension: 'bg-orange-500',
  pendiente: 'bg-blue-500',
  vencido: 'bg-red-500',
  completado: 'bg-green-500',
  proximo: 'bg-yellow-500',
} as const

type StatusKey = keyof typeof STATUS_COLORS

interface StatusDotProps {
  status: StatusKey
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

function StatusDot({ status, className, size = 'md' }: StatusDotProps) {
  const sizeClasses = {
    sm: 'h-2 w-2',
    md: 'h-3 w-3',
    lg: 'h-4 w-4',
  }

  return (
    <span
      className={cn(
        'inline-block rounded-full',
        STATUS_COLORS[status] || 'bg-gray-300',
        sizeClasses[size],
        className,
      )}
    />
  )
}

export { StatusDot }
