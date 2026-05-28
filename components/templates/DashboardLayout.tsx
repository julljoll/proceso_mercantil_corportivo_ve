'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import {
  Building2,
  FileText,
  Calendar,
  Clock,
  Users,
  LayoutDashboard,
  Menu,
  X,
  ChevronRight,
  Scale,
} from 'lucide-react'

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: <LayoutDashboard size={20} /> },
  { label: 'Demandas', href: '/demandas', icon: <Scale size={20} /> },
  { label: 'Sociedades', href: '/sociedades', icon: <Building2 size={20} /> },
  { label: 'Actas', href: '/actas', icon: <FileText size={20} /> },
  { label: 'Plazos', href: '/plazos', icon: <Clock size={20} /> },
  { label: 'Calendario', href: '/calendario', icon: <Calendar size={20} /> },
  { label: 'Usuarios', href: '/usuarios', icon: <Users size={20} /> },
]

interface DashboardLayoutProps {
  children: React.ReactNode
}

function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-gradient-to-br from-corporativo-50 via-white to-dorado-50">
      <div className="flex">
        <aside
          className={cn(
            'fixed inset-y-0 left-0 z-50 w-64 bg-white/80 backdrop-blur-xl border-r border-corporativo-100',
            'transform transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <div className="flex items-center justify-between h-16 px-6 border-b border-corporativo-100">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-corporativo-500 flex items-center justify-center">
                <Building2 size={18} className="text-white" />
              </div>
              <span className="font-semibold text-corporativo-800">
                MercantilCorp
              </span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-corporativo-400 hover:text-corporativo-600"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="px-3 py-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-corporativo-500 text-white shadow-md'
                      : 'text-corporativo-600 hover:bg-corporativo-50 hover:text-corporativo-900',
                  )}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {isActive && <ChevronRight size={16} className="ml-auto" />}
                </Link>
              )
            })}
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-corporativo-100">
            <div className="text-xs text-corporativo-400 text-center">
              MercantilCorp VE v1.0.0
            </div>
          </div>
        </aside>

        <div className="flex-1 min-h-screen">
          <header className="sticky top-0 z-40 h-16 bg-white/70 backdrop-blur-md border-b border-corporativo-100">
            <div className="flex items-center h-full px-6">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-corporativo-500 hover:text-corporativo-700 mr-4"
              >
                <Menu size={24} />
              </button>
              <div className="flex-1" />
            </div>
          </header>

          <main className="p-6">{children}</main>
        </div>
      </div>
    </div>
  )
}

export { DashboardLayout }
