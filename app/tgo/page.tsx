'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { REAL_TVER_PROJECTS, CARBON_PRICE_HISTORY, getDashboardStats, FOREST_TYPE_LABELS } from '@/lib/demo-data'
import TopBar from '@/components/TopBar'
import { TreePine, Leaf, AlertTriangle, Globe, TrendingUp } from 'lucide-react'
import { AreaChart, Area, BarChart, Bar, XAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell } from 'recharts'

const COLORS = ['#2C5F2D', '#97BC62', '#D4A437', '#1E4D8C', '#7B3F00']

export default function TGO() {
  const { user } = useAuth()
  const router = useRouter()
  const [tab, setTab] = useState<'overview' | 'risk' | 'market'>('overview')

  useEffect(() => {
    if (!user) router.replace('/select-role')
    else if (user.role !== 'tgo_admin') router.replace('/select-role')
  }, [user, router])
  if (!user) return null

  const s = getDashboardStats()
  const byType = Object.entries(REAL_TVER_PROJECTS.reduce((acc, p) => { acc[p.forest_type] = (acc[p.forest_type] || 0) + 1; return acc }, {} as Record<string, number>))
    .map(([name, value]) => ({ name: FOREST_TYPE_LABELS[name], value }))
  const priceData = CARBON_PRICE_HISTORY.map(p => ({ m: p.month.slice(5), price: p.price_thb, vol: Math.round(p.volume / 1000) }))
  const riskProjects = REAL_TVER_PROJECTS.map(p => {
    const days = Math.round((new Date(p.next_verification_due).getTime() - Date.now()) / 86400000)
    return { ...p, days, risk: days < 0 ? 85 : days < 30 ? 70 : days < 90 ? 45 : 20 }
  }).sort((a, b) => b.risk - a.risk)

  return (
    <div className="min-h-screen pb-8">
      <TopBar title="TGO Dashboard" subtitle="ภาพรวมตลาด T-VER ระดับชาติ" color="#4A1D8C" />

      <div className="px-5 space-y-5 fade-in">
        {/* KPI hero */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: TreePine, label: 'โครงการ', value: s.totalProjects, color: '#4A1D8C', bg: 'rgba(74,29,140,0.1)' },
            { icon: Leaf, label: 'tCO₂ issued', value: `${(s.totalIssued / 1000).toFixed(0)}K`, color: '#2C5F2D', bg: 'rgba(44,95,45,0.1)' },
            { icon: AlertTriangle, label: 'เลยกำหนด', value: s.overdue, color: '#C75450', bg: 'rgba(199,84,80,0.1)' },
            { icon: Globe, label: 'CORSIA', value: 'Active', color: '#1E4D8C', bg: 'rgba(30,77,140,0.1)' },
          ].map(k => {
            const Icon = k.icon
            return (
              <div key={k.label} className="card p-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2.5" style={{ background: k.bg }}><Icon className="w-5 h-5" style={{ color: k.color }} /></div>
                <div className="text-[22px] font-bold leading-none" style={{ color: 'var(--text-primary)' }}>{k.value}</div>
                <div className="text-[12px] mt-1" style={{ color: 'var(--text-muted)' }}>{k.label}</div>
              </div>
            )
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 p-1 rounded-2xl" style={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)' }}>
          {[{ id: 'overview', label: 'ภาพรวม' }, { id: 'risk', label: 'Risk' }, { id: 'market', label: 'ตลาด' }].map(t => (
            <button key={t.id} onClick={() => setTab(t.id as any)} className="press flex-1 py-2.5 rounded-xl text-[13px] font-semibold" style={{ background: tab === t.id ? '#4A1D8C' : 'transparent', color: tab === t.id ? '#fff' : 'var(--text-muted)' }}>{t.label}</button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="card p-4">
            <h3 className="text-[15px] font-bold mb-3" style={{ color: 'var(--text-primary)' }}>โครงการแยกตามประเภทป่า</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={byType} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75} innerRadius={40} paddingAngle={3}>
                  {byType.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)', borderRadius: 12, fontSize: 12 }} formatter={(v: any) => [`${v} โครงการ`]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {byType.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                  <span className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>{d.name}</span>
                  <span className="text-[12px] font-bold ml-auto" style={{ color: 'var(--text-primary)' }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'risk' && (
          <div className="space-y-2.5">
            {riskProjects.map(p => (
              <div key={p.id} className="card p-3.5 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: p.risk >= 70 ? 'rgba(199,84,80,0.1)' : p.risk >= 45 ? 'rgba(212,164,55,0.1)' : 'rgba(44,95,45,0.1)' }}>
                  <span className="text-[16px] font-bold" style={{ color: p.risk >= 70 ? '#C75450' : p.risk >= 45 ? '#D4A437' : '#2C5F2D' }}>{p.risk}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13.5px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{p.name_th}</p>
                  <div className="h-1.5 rounded-full mt-1.5 w-full" style={{ background: 'var(--bg)' }}>
                    <div className="h-full rounded-full" style={{ width: `${p.risk}%`, background: p.risk >= 70 ? '#C75450' : p.risk >= 45 ? '#D4A437' : '#2C5F2D' }} />
                  </div>
                </div>
                <span className="text-[11px] flex-shrink-0" style={{ color: p.days < 0 ? '#C75450' : 'var(--text-muted)' }}>{p.days < 0 ? `เลย ${Math.abs(p.days)}d` : `${p.days}d`}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'market' && (
          <>
            <div className="card p-4">
              <h3 className="text-[15px] font-bold mb-1" style={{ color: 'var(--text-primary)' }}>ราคา T-VER (฿/tCO₂)</h3>
              <p className="text-[12px] mb-3" style={{ color: 'var(--text-muted)' }}>หลัง ICAO รับรอง CORSIA</p>
              <ResponsiveContainer width="100%" height={150}>
                <AreaChart data={priceData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                  <defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4A1D8C" stopOpacity={0.3} /><stop offset="100%" stopColor="#4A1D8C" stopOpacity={0.02} /></linearGradient></defs>
                  <XAxis dataKey="m" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)', borderRadius: 12, fontSize: 12 }} formatter={(v: any) => [`${v.toLocaleString()} ฿`]} />
                  <Area type="monotone" dataKey="price" stroke="#4A1D8C" strokeWidth={2.5} fill="url(#tg)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="card p-4">
              <h3 className="text-[15px] font-bold mb-3" style={{ color: 'var(--text-primary)' }}>ปริมาณซื้อขาย (Kt)</h3>
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={priceData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                  <XAxis dataKey="m" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)', borderRadius: 12, fontSize: 12 }} formatter={(v: any) => [`${v} Kt`]} />
                  <Bar dataKey="vol" fill="#2C5F2D" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
