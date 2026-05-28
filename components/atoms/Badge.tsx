'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils/cn'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        activa: 'bg-green-100 text-green-800 border border-green-200',
        inactiva: 'bg-gray-100 text-gray-600 border border-gray-200',
        disuelta: 'bg-red-100 text-red-700 border border-red-200',
        liquidacion: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
        suspension: 'bg-orange-100 text-orange-700 border border-orange-200',
        pendiente: 'bg-blue-100 text-blue-700 border border-blue-200',
        vencido: 'bg-red-100 text-red-800 border border-red-200',
        completado: 'bg-green-100 text-green-700 border border-green-200',
        proximo: 'bg-yellow-100 text-yellow-700 border border-yellow-200',
        borrador: 'bg-gray-100 text-gray-500 border border-gray-200',
        firmada: 'bg-green-100 text-green-700 border border-green-200',
        registrada: 'bg-blue-100 text-blue-700 border border-blue-200',
        anulada: 'bg-red-100 text-red-700 border border-red-200',
      },
    },
    defaultVariants: {
      variant: 'pendiente',
    },
  },
)

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  children: React.ReactNode
  className?: string
}

function Badge({ children, variant, className }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)}>
      {children}
    </span>
  )
}

export { Badge, badgeVariants }
