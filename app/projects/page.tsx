'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { REAL_TVER_PROJECTS, FOREST_TYPE_LABELS } from '@/lib/demo-data'
import TopBar from '@/components/TopBar'
import BottomNav from '@/components/BottomNav'
import { TreePine, MapPin, Plus, Search, CheckCircle2, Clock, FileText } from 'lucide-react'

const STATUS_LABEL: Record<string, { label: string; color: string; bg: string }> = {
  registered: { label: 'ขึ้นทะเบียน', color: '#1E4D8C', bg: 'rgba(30,77,140,0.1)' },
  monitoring: { label: 'ติดตาม', color: '#D4A437', bg: 'rgba(212,164,55,0.12)' },
  verified: { label: 'ทวนสอบแล้ว', color: '#2C5F2D', bg: 'rgba(44,95,45,0.1)' },
}

export default function Projects() {
  const { user } = useAuth()
  const router = useRouter()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    if (!user) router.replace('/select-role')
  }, [user, router])
  if (!user) return null

  const filtered = REAL_TVER_PROJECTS.filter(p => {
    const matchQ = p.name_th.includes(q) || p.province.includes(q)
    const matchF = filter === 'all' || p.forest_type === filter
    return matchQ && matchF
  })

  const filters = [
    { id: 'all', label: 'ทั้งหมด' },
    { id: 'community', label: 'ป่าชุมชน' },
    { id: 'mangrove', label: 'ป่าชายเลน' },
    { id: 'restoration', label: 'ป่าฟื้นฟู' },
    { id: 'somrom', label: 'สวนสมรม' },
    { id: 'rubber', label: 'ยางพารา' },
  ]

  return (
    <div className="min-h-screen pb-safe">
      <TopBar title="โครงการ" subtitle={`${REAL_TVER_PROJECTS.length} โครงการ T-VER`} />

      <div className="px-5 space-y-4 fade-in">
        {/* Search */}
        <div className="relative">
          <Search className="w-[18px] h-[18px] absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input
            value={q} onChange={e => setQ(e.target.value)} placeholder="ค้นหาโครงการ หรือจังหวัด"
            className="w-full pl-11 pr-4 py-3 rounded-2xl text-[14px] outline-none"
            style={{ background: 'var(--input-bg)', border: '0.5px solid var(--border-color)', color: 'var(--text-primary)' }}
          />
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5">
          {filters.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} className="press flex-shrink-0 px-3.5 py-2 rounded-full text-[12.5px] font-medium"
              style={{ background: filter === f.id ? '#2C5F2D' : 'var(--bg-card)', color: filter === f.id ? '#fff' : 'var(--text-secondary)', border: `0.5px solid ${filter === f.id ? '#2C5F2D' : 'var(--border-color)'}` }}>
              {f.label}
            </button>
          ))}
        </div>

        {/* New project button */}
        <button onClick={() => router.push('/projects/new')} className="press w-full py-3.5 rounded-2xl flex items-center justify-center gap-2 text-[14px] font-bold" style={{ background: 'rgba(44,95,45,0.1)', color: '#2C5F2D', border: '1px dashed rgba(44,95,45,0.4)' }}>
          <Plus className="w-5 h-5" /> เพิ่มโครงการใหม่
        </button>

        {/* List */}
        <div className="space-y-3">
          {filtered.map(p => {
            const st = STATUS_LABEL[p.status]
            const days = Math.round((new Date(p.next_verification_due).getTime() - Date.now()) / 86400000)
            return (
              <button key={p.id} onClick={() => router.push(`/projects/${p.id}`)} className="press card w-full p-4 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(44,95,45,0.1)' }}>
                    <TreePine className="w-5 h-5" style={{ color: '#2C5F2D' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-[14.5px] font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>{p.name_th}</h4>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0" style={{ background: st.bg, color: st.color }}>{st.label}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="flex items-center gap-1 text-[12px]" style={{ color: 'var(--text-muted)' }}><MapPin className="w-3 h-3" />{p.province}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ background: 'rgba(44,95,45,0.08)', color: '#2C5F2D' }}>{FOREST_TYPE_LABELS[p.forest_type]}</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-3">
                  <div className="rounded-xl p-2 text-center" style={{ background: 'var(--bg)' }}>
                    <div className="text-[14px] font-bold" style={{ color: 'var(--text-primary)' }}>{p.trees}</div>
                    <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>ต้นไม้</div>
                  </div>
                  <div className="rounded-xl p-2 text-center" style={{ background: 'var(--bg)' }}>
                    <div className="text-[14px] font-bold" style={{ color: '#2C5F2D' }}>{p.total_issued_tco2.toLocaleString()}</div>
                    <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>tCO₂</div>
                  </div>
                  <div className="rounded-xl p-2 text-center" style={{ background: 'var(--bg)' }}>
                    <div className="text-[14px] font-bold" style={{ color: days < 0 ? '#C75450' : 'var(--text-primary)' }}>{days < 0 ? `เลย` : days}</div>
                    <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{days < 0 ? `${Math.abs(days)} วัน` : 'วัน'}</div>
                  </div>
                </div>
              </button>
            )
          })}
          {filtered.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 mx-auto mb-3" style={{ color: 'var(--text-muted)' }} />
              <p className="text-[14px]" style={{ color: 'var(--text-muted)' }}>ไม่พบโครงการ</p>
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
