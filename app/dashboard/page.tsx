'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { getDashboardStats, CARBON_TREND, REAL_TVER_PROJECTS, FOREST_TYPE_LABELS } from '@/lib/demo-data'
import TopBar from '@/components/TopBar'
import BottomNav from '@/components/BottomNav'
import { FolderOpen, TreePine, MapPin, Leaf, CheckCircle2, AlertTriangle, TrendingUp, ChevronRight, Activity } from 'lucide-react'
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from 'recharts'

export default function Dashboard() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) router.replace('/select-role')
    else if (user.role !== 'farmer') router.replace('/select-role')
  }, [user, router])
  if (!user) return null

  const s = getDashboardStats()
  const recentProjects = REAL_TVER_PROJECTS.slice(0, 4)

  return (
    <div className="min-h-screen pb-safe">
      <TopBar title={`สวัสดี, ${user.name.split(' ')[0]}`} subtitle="ภาพรวมโครงการ MRV ของคุณ" />

      <div className="px-5 space-y-5 fade-in">
        {/* Hero carbon card */}
        <div className="hero-gradient rounded-3xl p-5 text-white">
          <div className="flex items-center gap-2 mb-1">
            <Leaf className="w-4 h-4" />
            <span className="text-[13px] text-white/80">CO₂ ที่กักเก็บได้รวม</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[38px] font-bold leading-none">{s.totalIssued.toLocaleString()}</span>
            <span className="text-[16px] text-white/80">tCO₂</span>
          </div>
          <div className="flex items-center gap-1.5 mt-2">
            <TrendingUp className="w-3.5 h-3.5 text-white/90" />
            <span className="text-[12px] text-white/90">มูลค่าประมาณ {(s.totalIssued * 2100).toLocaleString()} บาท</span>
          </div>
        </div>

        {/* Alert if overdue */}
        {s.overdue > 0 && (
          <button onClick={() => router.push('/verification')} className="press w-full rounded-2xl p-3.5 flex items-center gap-3" style={{ background: 'rgba(199,84,80,0.1)', border: '0.5px solid rgba(199,84,80,0.3)' }}>
            <AlertTriangle className="w-5 h-5 flex-shrink-0" style={{ color: '#C75450' }} />
            <div className="flex-1 text-left">
              <p className="text-[13.5px] font-semibold" style={{ color: '#C75450' }}>มี {s.overdue} โครงการเลยกำหนดทวนสอบ</p>
              <p className="text-[12px]" style={{ color: 'var(--text-muted)' }}>แตะเพื่อดูรายละเอียด</p>
            </div>
            <ChevronRight className="w-4 h-4" style={{ color: '#C75450' }} />
          </button>
        )}

        {/* Stat grid 2x2 */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: FolderOpen, label: 'โครงการ', value: s.totalProjects, color: '#2C5F2D', bg: 'rgba(44,95,45,0.1)' },
            { icon: TreePine, label: 'ต้นไม้', value: s.totalTrees.toLocaleString(), color: '#2C5F2D', bg: 'rgba(44,95,45,0.1)' },
            { icon: MapPin, label: 'พื้นที่ (ไร่)', value: s.totalArea.toLocaleString(), color: '#1E4D8C', bg: 'rgba(30,77,140,0.1)' },
            { icon: CheckCircle2, label: 'Credit ออกแล้ว', value: s.totalIssued.toLocaleString(), color: '#4A1D8C', bg: 'rgba(74,29,140,0.1)' },
          ].map(st => {
            const Icon = st.icon
            return (
              <div key={st.label} className="card p-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2.5" style={{ background: st.bg }}>
                  <Icon className="w-5 h-5" style={{ color: st.color }} />
                </div>
                <div className="text-[22px] font-bold leading-none" style={{ color: 'var(--text-primary)' }}>{st.value}</div>
                <div className="text-[12px] mt-1" style={{ color: 'var(--text-muted)' }}>{st.label}</div>
              </div>
            )
          })}
        </div>

        {/* Carbon trend chart */}
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-[18px] h-[18px]" style={{ color: '#2C5F2D' }} />
            <h3 className="text-[15px] font-bold" style={{ color: 'var(--text-primary)' }}>แนวโน้มการกักเก็บคาร์บอน</h3>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={CARBON_TREND} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2C5F2D" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#2C5F2D" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} interval={1} />
              <Tooltip
                contentStyle={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)', borderRadius: 12, fontSize: 12 }}
                labelStyle={{ color: 'var(--text-primary)' }}
                formatter={(v: any) => [`${v} tCO₂`, 'CO₂']}
              />
              <Area type="monotone" dataKey="co2" stroke="#2C5F2D" strokeWidth={2.5} fill="url(#cg)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Recent projects */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[15px] font-bold" style={{ color: 'var(--text-primary)' }}>โครงการล่าสุด</h3>
            <button onClick={() => router.push('/projects')} className="text-[13px] font-medium" style={{ color: '#2C5F2D' }}>ดูทั้งหมด</button>
          </div>
          <div className="space-y-2.5">
            {recentProjects.map(p => (
              <button key={p.id} onClick={() => router.push(`/projects/${p.id}`)} className="press card w-full p-3.5 flex items-center gap-3 text-left">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(44,95,45,0.1)' }}>
                  <TreePine className="w-5 h-5" style={{ color: '#2C5F2D' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{p.name_th}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>{p.province}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ background: 'rgba(44,95,45,0.1)', color: '#2C5F2D' }}>{FOREST_TYPE_LABELS[p.forest_type]}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-[14px] font-bold" style={{ color: '#2C5F2D' }}>{p.total_issued_tco2.toLocaleString()}</div>
                  <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>tCO₂</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
