'use client'
import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { REAL_TVER_PROJECTS, FOREST_TYPE_LABELS, CARBON_TREND } from '@/lib/demo-data'
import TopBar from '@/components/TopBar'
import { TreePine, MapPin, Activity, Leaf, ClipboardCheck, CheckCircle2, Calendar, Ruler, Gauge } from 'lucide-react'
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from 'recharts'

export default function ProjectDetail() {
  const { user } = useAuth()
  const router = useRouter()
  const params = useParams()
  const [tab, setTab] = useState<'overview' | 'sensors' | 'carbon' | 'verification'>('overview')

  useEffect(() => { if (!user) router.replace('/select-role') }, [user, router])
  if (!user) return null

  const id = Number(params.id)
  const p = REAL_TVER_PROJECTS.find(x => x.id === id)
  if (!p) return (
    <div className="min-h-screen">
      <TopBar title="ไม่พบโครงการ" back />
      <div className="px-5 text-center py-12"><p style={{ color: 'var(--text-muted)' }}>ไม่พบข้อมูลโครงการนี้</p></div>
    </div>
  )

  const days = Math.round((new Date(p.next_verification_due).getTime() - Date.now()) / 86400000)
  const tabs = [
    { id: 'overview', label: 'ข้อมูล', icon: TreePine },
    { id: 'sensors', label: 'เซนเซอร์', icon: Activity },
    { id: 'carbon', label: 'คาร์บอน', icon: Leaf },
    { id: 'verification', label: 'ทวนสอบ', icon: ClipboardCheck },
  ]

  // Simulated sensors for this project
  const sensorReadings = [
    { id: 'S001', dbh: 28.4, height: 14.2, status: 'normal', date: '2 ชม.ที่แล้ว' },
    { id: 'S002', dbh: 15.7, height: 9.8, status: 'normal', date: '5 ชม.ที่แล้ว' },
    { id: 'S003', dbh: 42.1, height: 18.5, status: 'anomaly', date: '1 วันที่แล้ว' },
    { id: 'S004', dbh: 9.3, height: 6.1, status: 'normal', date: '1 วันที่แล้ว' },
  ]

  return (
    <div className="min-h-screen pb-8">
      <TopBar title="รายละเอียดโครงการ" back />

      <div className="px-5 fade-in">
        {/* Hero */}
        <div className="hero-gradient rounded-3xl p-5 text-white mb-4">
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/20">{FOREST_TYPE_LABELS[p.forest_type]}</span>
          <h2 className="text-[20px] font-bold leading-tight mt-2.5">{p.name_th}</h2>
          <div className="flex items-center gap-3 mt-2">
            <span className="flex items-center gap-1 text-[13px] text-white/85"><MapPin className="w-4 h-4" />{p.province}</span>
            <span className="text-[13px] text-white/85">{p.tgo_registration_number}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1.5 p-1 rounded-2xl mb-4" style={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)' }}>
          {tabs.map(t => {
            const Icon = t.icon
            const active = tab === t.id
            return (
              <button key={t.id} onClick={() => setTab(t.id as any)} className="press flex-1 flex flex-col items-center gap-1 py-2 rounded-xl" style={{ background: active ? '#2C5F2D' : 'transparent' }}>
                <Icon className="w-[18px] h-[18px]" style={{ color: active ? '#fff' : 'var(--text-muted)' }} />
                <span className="text-[11px] font-medium" style={{ color: active ? '#fff' : 'var(--text-muted)' }}>{t.label}</span>
              </button>
            )
          })}
        </div>

        {/* Overview */}
        {tab === 'overview' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: TreePine, label: 'ต้นไม้', value: p.trees, color: '#2C5F2D' },
                { icon: MapPin, label: 'พื้นที่ (ไร่)', value: p.area_rai.toLocaleString(), color: '#1E4D8C' },
                { icon: Leaf, label: 'CO₂ issued', value: p.total_issued_tco2.toLocaleString(), color: '#4A1D8C' },
                { icon: Gauge, label: 'คาด/ปี', value: p.expected_reduction_tco2_year.toLocaleString(), color: '#7B3F00' },
              ].map(st => {
                const Icon = st.icon
                return (
                  <div key={st.label} className="card p-4">
                    <Icon className="w-5 h-5 mb-2" style={{ color: st.color }} />
                    <div className="text-[20px] font-bold" style={{ color: 'var(--text-primary)' }}>{st.value}</div>
                    <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>{st.label}</div>
                  </div>
                )
              })}
            </div>
            <div className="card p-4 space-y-3">
              <h4 className="text-[14px] font-bold" style={{ color: 'var(--text-primary)' }}>ข้อมูลโครงการ</h4>
              {[
                ['Methodology', p.methodology],
                ['TGO Registration', p.tgo_registration_number],
                ['ประเภทป่า', FOREST_TYPE_LABELS[p.forest_type]],
                ['สถานะ', p.status === 'verified' ? 'ทวนสอบแล้ว' : p.status === 'monitoring' ? 'ติดตาม' : 'ขึ้นทะเบียน'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between py-2 border-b" style={{ borderColor: 'var(--border-color)' }}>
                  <span className="text-[13px]" style={{ color: 'var(--text-muted)' }}>{k}</span>
                  <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sensors */}
        {tab === 'sensors' && (
          <div className="space-y-3">
            <div className="card p-4 flex items-center justify-between">
              <div>
                <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>การวัดทั้งหมด</p>
                <p className="text-[24px] font-bold" style={{ color: 'var(--text-primary)' }}>{p.trees * 2}</p>
              </div>
              <div className="text-right">
                <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>Anomalies</p>
                <p className="text-[24px] font-bold" style={{ color: '#C75450' }}>1</p>
              </div>
            </div>
            {sensorReadings.map(s => (
              <div key={s.id} className="card p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4" style={{ color: s.status === 'anomaly' ? '#C75450' : '#2C5F2D' }} />
                    <span className="text-[14px] font-bold" style={{ color: 'var(--text-primary)' }}>{s.id}</span>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded-full font-medium" style={{ background: s.status === 'anomaly' ? 'rgba(199,84,80,0.1)' : 'rgba(44,95,45,0.1)', color: s.status === 'anomaly' ? '#C75450' : '#2C5F2D' }}>
                    {s.status === 'anomaly' ? 'ผิดปกติ' : 'ปกติ'}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-[13px]" style={{ color: 'var(--text-secondary)' }}><Ruler className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />DBH {s.dbh} cm</span>
                  <span className="flex items-center gap-1.5 text-[13px]" style={{ color: 'var(--text-secondary)' }}><TreePine className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />สูง {s.height} m</span>
                </div>
                <p className="text-[11px] mt-1.5" style={{ color: 'var(--text-muted)' }}>{s.date}</p>
              </div>
            ))}
          </div>
        )}

        {/* Carbon */}
        {tab === 'carbon' && (
          <div className="space-y-3">
            <div className="card p-4">
              <h4 className="text-[14px] font-bold mb-3" style={{ color: 'var(--text-primary)' }}>การกักเก็บคาร์บอนรายเดือน</h4>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={CARBON_TREND} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                  <defs><linearGradient id="pcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2C5F2D" stopOpacity={0.3} /><stop offset="100%" stopColor="#2C5F2D" stopOpacity={0.02} /></linearGradient></defs>
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} interval={1} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)', borderRadius: 12, fontSize: 12 }} formatter={(v: any) => [`${v} tCO₂`]} />
                  <Area type="monotone" dataKey="co2" stroke="#2C5F2D" strokeWidth={2.5} fill="url(#pcg)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="card p-4 space-y-3">
              <div className="flex items-center justify-between py-1">
                <span className="text-[13px]" style={{ color: 'var(--text-muted)' }}>สมการ Allometric</span>
                <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>Chave et al. 2014</span>
              </div>
              <div className="rounded-2xl p-3" style={{ background: 'var(--bg)' }}>
                <p className="text-[12px] font-mono text-center" style={{ color: 'var(--text-secondary)' }}>AGB = 0.0673 × (ρ·D²·H)^0.976</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px]" style={{ color: 'var(--text-muted)' }}>CO₂ ที่ออกแล้ว</span>
                <span className="text-[18px] font-bold" style={{ color: '#2C5F2D' }}>{p.total_issued_tco2.toLocaleString()} tCO₂</span>
              </div>
            </div>
          </div>
        )}

        {/* Verification */}
        {tab === 'verification' && (
          <div className="space-y-3">
            <div className="card p-4" style={{ borderLeft: `3px solid ${days < 0 ? '#C75450' : '#2C5F2D'}` }}>
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5" style={{ color: days < 0 ? '#C75450' : '#2C5F2D' }} />
                <h4 className="text-[14px] font-bold" style={{ color: 'var(--text-primary)' }}>การทวนสอบครั้งถัดไป</h4>
              </div>
              <p className="text-[13px]" style={{ color: 'var(--text-muted)' }}>{new Date(p.next_verification_due).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              <p className="text-[15px] font-bold mt-1" style={{ color: days < 0 ? '#C75450' : '#2C5F2D' }}>{days < 0 ? `เลยกำหนด ${Math.abs(days)} วัน` : `อีก ${days} วัน`}</p>
            </div>
            <div className="card p-4">
              <h4 className="text-[14px] font-bold mb-3" style={{ color: 'var(--text-primary)' }}>ประวัติการทวนสอบ</h4>
              <div className="space-y-3">
                {[
                  { date: '2567', result: 'Positive', cars: 0 },
                  { date: '2565', result: 'Positive', cars: 1 },
                ].map((v, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: '#2C5F2D' }} />
                    <div className="flex-1">
                      <p className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>ทวนสอบปี {v.date}</p>
                      <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{v.cars === 0 ? 'ไม่มีข้อบกพร่อง' : `${v.cars} CAR`}</p>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full" style={{ background: 'rgba(44,95,45,0.1)', color: '#2C5F2D' }}>{v.result}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
