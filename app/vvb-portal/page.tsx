'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { REAL_TVER_PROJECTS } from '@/lib/demo-data'
import TopBar from '@/components/TopBar'
import { ClipboardCheck, Clock, AlertTriangle, Calendar, X, CheckCircle2, MapPin } from 'lucide-react'

function daysFromNow(d: number) { const dt = new Date(); dt.setDate(dt.getDate() + d); return dt.toISOString() }

const QUEUE = [
  { id: 1, project_id: 2, type: 'verification', due: daysFromNow(45), cars: 0, label: 'รอดำเนินการ', st: 'scheduled' },
  { id: 2, project_id: 6, type: 'validation', due: daysFromNow(12), cars: 2, label: 'กำลังดำเนินการ', st: 'progress' },
  { id: 3, project_id: 10, type: 'verification', due: daysFromNow(-8), cars: 3, label: 'เลยกำหนด', st: 'overdue' },
  { id: 4, project_id: 9, type: 'validation', due: daysFromNow(90), cars: 0, label: 'รอดำเนินการ', st: 'scheduled' },
]

function WorkSheet({ item, project, onClose }: { item: any; project: any; onClose: () => void }) {
  const [cars, setCars] = useState(item.cars)
  const [saved, setSaved] = useState(false)
  const checks = ['ตรวจสอบ Monitoring Report', 'ตรวจสอบสมการ allometric', 'ตรวจสอบข้อมูล sensor', 'Site visit สุ่มตรวจ plots', 'ตรวจสอบ boundary']
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={onClose}>
      <div className="sheet-enter w-full max-w-[480px] rounded-t-3xl p-5 pb-8 max-h-[85vh] overflow-y-auto no-scrollbar" style={{ background: 'var(--bg-card)' }} onClick={e => e.stopPropagation()}>
        <div className="w-10 h-1 rounded-full mx-auto mb-4" style={{ background: 'var(--border-color)' }} />
        {!saved ? (
          <>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-[18px] font-bold" style={{ color: 'var(--text-primary)' }}>Workfile</h3>
              <button onClick={onClose} className="press w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--bg)' }}><X className="w-4 h-4" style={{ color: 'var(--text-muted)' }} /></button>
            </div>
            <p className="text-[13px] mb-4" style={{ color: 'var(--text-muted)' }}>{project?.name_th} • {item.type.toUpperCase()}</p>

            <p className="text-[13px] font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>Checklist (ISO 14064-3:2019)</p>
            <div className="space-y-2 mb-4">
              {checks.map((c, i) => (
                <label key={i} className="flex items-center gap-3 p-3 rounded-2xl" style={{ background: 'var(--bg)' }}>
                  <input type="checkbox" className="w-4 h-4 accent-green-700" />
                  <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>{c}</span>
                </label>
              ))}
            </div>

            <p className="text-[13px] font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>Corrective Action Requests</p>
            <div className="flex items-center gap-4 mb-5">
              <button onClick={() => setCars(Math.max(0, cars - 1))} className="press w-11 h-11 rounded-xl text-xl font-bold" style={{ background: 'var(--bg)', color: 'var(--text-primary)' }}>−</button>
              <span className="text-[28px] font-bold w-12 text-center" style={{ color: cars > 0 ? '#C75450' : '#2C5F2D' }}>{cars}</span>
              <button onClick={() => setCars(cars + 1)} className="press w-11 h-11 rounded-xl text-xl font-bold" style={{ background: 'var(--bg)', color: 'var(--text-primary)' }}>+</button>
            </div>

            <button onClick={() => setSaved(true)} className="press w-full py-4 rounded-2xl text-white text-[16px] font-bold" style={{ background: '#7B3F00' }}>บันทึก Workfile</button>
          </>
        ) : (
          <div className="text-center py-6">
            <CheckCircle2 className="w-16 h-16 mx-auto mb-4" style={{ color: '#2C5F2D' }} />
            <h3 className="text-[18px] font-bold mb-2" style={{ color: 'var(--text-primary)' }}>บันทึกแล้ว</h3>
            <button onClick={onClose} className="press w-full py-3.5 rounded-2xl text-white text-[15px] font-bold mt-4" style={{ background: '#2C5F2D' }}>ปิด</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function VVB() {
  const { user } = useAuth()
  const router = useRouter()
  const [sheet, setSheet] = useState<any>(null)

  useEffect(() => {
    if (!user) router.replace('/select-role')
    else if (user.role !== 'vvb') router.replace('/select-role')
  }, [user, router])
  if (!user) return null

  const overdue = QUEUE.filter(q => q.st === 'overdue').length

  return (
    <div className="min-h-screen pb-8">
      {sheet && <WorkSheet item={sheet} project={REAL_TVER_PROJECTS.find(p => p.id === sheet.project_id)} onClose={() => setSheet(null)} />}
      <TopBar title="VVB Portal" subtitle="คิวทวนสอบ ISO 14064-3:2019" color="#7B3F00" />

      <div className="px-5 space-y-5 fade-in">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'ทั้งหมด', value: QUEUE.length, color: '#7B3F00', bg: 'rgba(123,63,0,0.1)' },
            { label: 'ดำเนินการ', value: QUEUE.filter(q => q.st === 'progress').length, color: '#1E4D8C', bg: 'rgba(30,77,140,0.1)' },
            { label: 'เลยกำหนด', value: overdue, color: '#C75450', bg: 'rgba(199,84,80,0.1)' },
          ].map(s => (
            <div key={s.label} className="card p-3.5 text-center">
              <div className="text-[26px] font-bold" style={{ color: s.color }}>{s.value}</div>
              <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-[15px] font-bold mb-3" style={{ color: 'var(--text-primary)' }}>คิวทวนสอบ</h3>
          <div className="space-y-3">
            {QUEUE.map(item => {
              const p = REAL_TVER_PROJECTS.find(x => x.id === item.project_id)
              const days = Math.round((new Date(item.due).getTime() - Date.now()) / 86400000)
              const isOverdue = days < 0, isUrgent = days >= 0 && days <= 30
              const accent = isOverdue ? '#C75450' : isUrgent ? '#D4A437' : '#2C5F2D'
              return (
                <button key={item.id} onClick={() => setSheet(item)} className="press card w-full p-4 text-left" style={{ borderLeft: `3px solid ${accent}` }}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full" style={{ background: `${accent}1A`, color: accent }}>{item.label}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: 'var(--bg)', color: 'var(--text-muted)' }}>{item.type.toUpperCase()}</span>
                    {item.cars > 0 && <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: 'rgba(199,84,80,0.1)', color: '#C75450' }}>{item.cars} CARs</span>}
                  </div>
                  <h4 className="text-[14.5px] font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>{p?.name_th}</h4>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="flex items-center gap-1 text-[12px]" style={{ color: 'var(--text-muted)' }}><MapPin className="w-3.5 h-3.5" />{p?.province}</span>
                    <span className="flex items-center gap-1 text-[12px] font-medium" style={{ color: accent }}><Calendar className="w-3.5 h-3.5" />{isOverdue ? `เลย ${Math.abs(days)} วัน` : `อีก ${days} วัน`}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
