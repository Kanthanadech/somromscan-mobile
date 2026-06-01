'use client'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth, UserRole } from '@/lib/auth'
import { Home, ShoppingCart, ClipboardCheck, Building2, FolderOpen, Activity, BarChart3, Leaf } from 'lucide-react'

interface NavItem { icon: any; label: string; path: string }

const NAV_BY_ROLE: Record<UserRole, NavItem[]> = {
  farmer: [
    { icon: Home, label: 'หน้าหลัก', path: '/dashboard' },
    { icon: FolderOpen, label: 'โครงการ', path: '/projects' },
    { icon: Activity, label: 'เซนเซอร์', path: '/sensors' },
    { icon: ClipboardCheck, label: 'ทวนสอบ', path: '/verification' },
  ],
  buyer: [
    { icon: Home, label: 'หน้าหลัก', path: '/buyer' },
    { icon: ShoppingCart, label: 'ตลาด', path: '/buyer' },
  ],
  vvb: [
    { icon: Home, label: 'หน้าหลัก', path: '/vvb-portal' },
    { icon: ClipboardCheck, label: 'ทวนสอบ', path: '/vvb-portal' },
  ],
  tgo_admin: [
    { icon: Home, label: 'ภาพรวม', path: '/tgo' },
    { icon: BarChart3, label: 'สถิติ', path: '/tgo' },
  ],
}

export default function BottomNav() {
  const pathname = usePathname()
  const router = useRouter()
  const { user } = useAuth()
  if (!user) return null

  const items = NAV_BY_ROLE[user.role]
  if (items.length < 2) return null

  return (
    <nav className="bottom-nav">
      <div className="flex items-center justify-around px-2 pt-2 pb-2">
        {items.map((item) => {
          const Icon = item.icon
          const active = pathname === item.path
          return (
            <button
              key={item.label}
              onClick={() => router.push(item.path)}
              className="press flex flex-col items-center gap-1 px-3 py-1.5 rounded-2xl min-w-[64px]"
              style={{ background: active ? 'rgba(44,95,45,0.1)' : 'transparent' }}
            >
              <Icon className="w-[22px] h-[22px]" style={{ color: active ? '#2C5F2D' : 'var(--text-muted)', strokeWidth: active ? 2.4 : 2 }} />
              <span className="text-[10px] font-medium" style={{ color: active ? '#2C5F2D' : 'var(--text-muted)' }}>{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
