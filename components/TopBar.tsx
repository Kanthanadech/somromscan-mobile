'use client'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { useTheme } from '@/lib/theme'
import { ChevronLeft, LogOut, Moon, Sun } from 'lucide-react'

interface Props {
  title: string
  subtitle?: string
  back?: boolean
  color?: string
}

export default function TopBar({ title, subtitle, back, color = '#2C5F2D' }: Props) {
  const router = useRouter()
  const { logout } = useAuth()
  const { dark, toggle } = useTheme()

  return (
    <div className="sticky top-0 z-40 px-5 pt-4 pb-3 flex items-center justify-between" style={{ background: 'var(--bg)' }}>
      <div className="flex items-center gap-2.5 min-w-0">
        {back && (
          <button onClick={() => router.back()} className="press w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)' }}>
            <ChevronLeft className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
          </button>
        )}
        <div className="min-w-0">
          <h1 className="text-[22px] font-bold leading-tight truncate" style={{ color: 'var(--text-primary)' }}>{title}</h1>
          {subtitle && <p className="text-[13px] truncate" style={{ color: 'var(--text-muted)' }}>{subtitle}</p>}
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <button onClick={toggle} className="press w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)' }}>
          {dark ? <Sun className="w-[18px] h-[18px]" style={{ color: '#D4A437' }} /> : <Moon className="w-[18px] h-[18px]" style={{ color: 'var(--text-secondary)' }} />}
        </button>
        <button onClick={() => { logout(); router.push('/select-role') }} className="press w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)' }}>
          <LogOut className="w-[18px] h-[18px]" style={{ color: 'var(--text-secondary)' }} />
        </button>
      </div>
    </div>
  )
}
