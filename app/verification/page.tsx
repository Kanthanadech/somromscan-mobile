'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { REAL_TVER_PROJECTS } from '@/lib/demo-data'
import TopBar from '@/components/TopBar'
import BottomNav from '@/components/BottomNav'
import { Calendar, MapPin, AlertTriangle, CheckCircle2, Clock } from 'lucide-react'

export default function Verification() {
  const { user } = useAuth()
  const router = useRouter()
  useEffect(() => { if (!user) router.replace('/select-role') }, [user, router])
  if (!user) return null

  const withDays = REAL_TVER_PROJECTS.map(p => ({
    ...p, days: Math.round((new Date(p.next_verification_due).getTime() - Date.now()) / 86400000)
  })).sort((a, b) => a.days - b.days)

  const overdue = withDays.filter(p => p.days < 0)
  const upcoming = withDays.filter(p => p.days >= 0)

  return (
    <div className="min-h-screen pb-safe">
      <TopBar title="กำหนดทวนสอบ" subtitle="ติดตามวันทวนสอบทุกโครงการ" />
      <div className="px-5 space-y-4 fade-in">
        {/* Summary */}
        <div className="grid grid-cols-2 gap-3">
          <div className="card p-4" style={{ borderLeft: '3px solid #C75450' }}>
            <AlertTriangle className="w-5 h-5 mb-2" style={{ color: '#C75450' }} />
            <div className="text-[24px] font-bold" style={{ color: '#C75450' }}>{overdue.length}</div>
            <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>เลยกำหนด</div>
          </div>
          <div className="card p-4" style={{ borderLeft: '3px solid #2C5F2D' }}>
            <Clock className="w-5 h-5 mb-2" style={{ color: '#2C5F2D' }} />
            <div className="text-[24px] font-bold" style={{ color: 'var(--text-primary)' }}>{upcoming.length}</div>
            <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>กำลังจะถึง</div>
          </div>
        </div>

        {/* Overdue */}
        {overdue.length > 0 && (
          <div>
            <h3 className="text-[14px] font-bold mb-2.5 flex items-center gap-2" style={{ color: '#C75450' }}>
              <AlertTriangle className="w-4 h-4" /> เลยกำหนดแล้ว
            </h3>
            <div className="space-y-2.5">
              {overdue.map(p => (
                <button key={p.id} onClick={() => router.push(`/projects/${p.id}`)} className="press card w-full p-4 text-left" style={{ borderLeft: '3px solid #C75450' }}>
                  <h4 className="text-[14px] font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>{p.name_th}</h4>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="flex items-center gap-1 text-[12px]" style={{ color: 'var(--text-muted)' }}><MapPin className="w-3.5 h-3.5" />{p.province}</span>
                    <span className="flex items-center gap-1 text-[12px] font-semibold" style={{ color: '#C75450' }}><Calendar className="w-3.5 h-3.5" />เลย {Math.abs(p.days)} วัน</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Upcoming */}
        <div>
          <h3 className="text-[14px] font-bold mb-2.5 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Clock className="w-4 h-4" style={{ color: '#2C5F2D' }} /> กำหนดถัดไป
          </h3>
          <div className="space-y-2.5">
            {upcoming.map(p => {
              const urgent = p.days <= 30
              return (
                <button key={p.id} onClick={() => router.push(`/projects/${p.id}`)} className="press card w-full p-4 text-left" style={{ borderLeft: `3px solid ${urgent ? '#D4A437' : '#2C5F2D'}` }}>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-[14px] font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>{p.name_th}</h4>
                    {p.status === 'verified' && <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: '#2C5F2D' }} />}
                  </div>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="flex items-center gap-1 text-[12px]" style={{ color: 'var(--text-muted)' }}><MapPin className="w-3.5 h-3.5" />{p.province}</span>
                    <span className="flex items-center gap-1 text-[12px] font-semibold" style={{ color: urgent ? '#D4A437' : '#2C5F2D' }}>
                      <Calendar className="w-3.5 h-3.5" />อีก {p.days} วัน
                    </span>
                  </div>
                  <p className="text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>{new Date(p.next_verification_due).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </button>
              )
            })}
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
