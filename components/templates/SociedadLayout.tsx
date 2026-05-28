'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils/cn'
import { Building2, FileText, Clock, BookOpen } from 'lucide-react'

interface Tab {
  id: string
  label: string
  icon: React.ReactNode
}

const TABS: Tab[] = [
  { id: 'info', label: 'Información', icon: <Building2 size={16} /> },
  { id: 'actas', label: 'Actas', icon: <FileText size={16} /> },
  { id: 'plazos', label: 'Plazos', icon: <Clock size={16} /> },
  { id: 'libros', label: 'Libros', icon: <BookOpen size={16} /> },
]

interface SociedadLayoutProps {
  children: React.ReactNode
  denominacion: string
  rif: string
  activeTab?: string
  onTabChange?: (tab: string) => void
}

function SociedadLayout({
  children,
  denominacion,
  rif,
  activeTab = 'info',
  onTabChange,
}: SociedadLayoutProps) {
  return (
    <div className="space-y-6">
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-corporativo-100 p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-corporativo-800">
              {denominacion}
            </h2>
            <p className="text-sm text-corporativo-500 font-mono mt-1">{rif}</p>
          </div>
        </div>
      </div>

      <div className="flex gap-1 bg-white/50 rounded-xl p-1 border border-corporativo-100">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange?.(tab.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
              activeTab === tab.id
                ? 'bg-corporativo-500 text-white shadow-sm'
                : 'text-corporativo-600 hover:text-corporativo-800 hover:bg-corporativo-50',
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div>{children}</div>
    </div>
  )
}

export { SociedadLayout }
