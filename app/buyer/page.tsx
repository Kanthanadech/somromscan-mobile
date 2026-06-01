'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { REAL_TVER_PROJECTS, CARBON_PRICE_HISTORY, FOREST_TYPE_LABELS } from '@/lib/demo-data'
import TopBar from '@/components/TopBar'
import { ShoppingCart, MapPin, TrendingUp, X, CheckCircle2, Leaf } from 'lucide-react'
import { AreaChart, Area, XAxis, ResponsiveContainer, Tooltip } from 'recharts'

function BuySheet({ project, onClose }: { project: any; onClose: () => void }) {
  const [sent, setSent] = useState(false)
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ background: 'rgba(0,0,0,0.5)' }} onClick={onClose}>
      <div className="sheet-enter w-full max-w-[480px] rounded-t-3xl p-5 pb-8" style={{ background: 'var(--bg-card)' }} onClick={e => e.stopPropagation()}>
        <div className="w-10 h-1 rounded-full mx-auto mb-4" style={{ background: 'var(--border-color)' }} />
        {!sent ? (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-bold" style={{ color: 'var(--text-primary)' }}>ติดต่อซื้อ Credit</h3>
              <button onClick={onClose} className="press w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--bg)' }}><X className="w-4 h-4" style={{ color: 'var(--text-muted)' }} /></button>
            </div>
            <p className="text-[13px] mb-4" style={{ color: 'var(--text-muted)' }}>{project.name_th}</p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-2xl p-3" style={{ background: 'var(--bg)' }}>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>tCO₂ available</div>
                <div className="text-[18px] font-bold" style={{ color: '#1E4D8C' }}>{project.total_issued_tco2.toLocaleString()}</div>
              </div>
              <div className="rounded-2xl p-3" style={{ background: 'var(--bg)' }}>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>ราคา/tCO₂</div>
                <div className="text-[18px] font-bold" style={{ color: '#2C5F2D' }}>2,100 ฿</div>
              </div>
            </div>
            <input type="number" placeholder="จำนวน tCO₂ ที่ต้องการ" className="w-full px-4 py-3.5 rounded-2xl text-[15px] outline-none mb-3" style={{ background: 'var(--input-bg)', border: '0.5px solid var(--border-color)', color: 'var(--text-primary)' }} />
            <button onClick={() => setSent(true)} className="press w-full py-4 rounded-2xl text-white text-[16px] font-bold" style={{ background: '#1E4D8C' }}>ส่งคำขอซื้อ</button>
          </>
        ) : (
          <div className="text-center py-6">
            <CheckCircle2 className="w-16 h-16 mx-auto mb-4" style={{ color: '#2C5F2D' }} />
            <h3 className="text-[18px] font-bold mb-2" style={{ color: 'var(--text-primary)' }}>ส่งคำขอสำเร็จ</h3>
            <p className="text-[13px] mb-5" style={{ color: 'var(--text-muted)' }}>ทีมงานจะติดต่อกลับภายใน 2-3 วันทำการ</p>
            <button onClick={onClose} className="press w-full py-3.5 rounded-2xl text-white text-[15px] font-bold" style={{ background: '#2C5F2D' }}>ปิด</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Buyer() {
  const { user } = useAuth()
  const router = useRouter()
  const [sheet, setSheet] = useState<any>(null)

  useEffect(() => {
    if (!user) router.replace('/select-role')
    else if (user.role !== 'buyer') router.replace('/select-role')
  }, [user, router])
  if (!user) return null

  const available = REAL_TVER_PROJECTS.filter(p => p.total_issued_tco2 > 0)
  const priceData = CARBON_PRICE_HISTORY.map(p => ({ m: p.month.slice(5), price: p.price_thb }))

  return (
    <div className="min-h-screen pb-8">
      {sheet && <BuySheet project={sheet} onClose={() => setSheet(null)} />}
      <TopBar title="ตลาดคาร์บอน" subtitle="ซื้อ T-VER Credit จากโครงการรับรอง" color="#1E4D8C" />

      <div className="px-5 space-y-5 fade-in">
        {/* Price hero */}
        <div className="rounded-3xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #1E4D8C 0%, #2A6BB8 100%)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[13px] text-white/80">ราคา T-VER ล่าสุด</p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[34px] font-bold leading-none">2,100</span>
                <span className="text-[15px] text-white/80">฿/tCO₂</span>
              </div>
            </div>
            <div className="text-right">
              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/15">
                <TrendingUp className="w-3 h-3" />
                <span className="text-[11px] font-semibold">+14 เท่า</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={60}>
            <AreaChart data={priceData} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
              <defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fff" stopOpacity={0.4} /><stop offset="100%" stopColor="#fff" stopOpacity={0} /></linearGradient></defs>
              <Area type="monotone" dataKey="price" stroke="#fff" strokeWidth={2} fill="url(#pg)" />
            </AreaChart>
          </ResponsiveContainer>
          <p className="text-[11px] text-white/70 -mt-1">พุ่งหลัง ICAO รับรอง CORSIA Eligible (ก.ค. 2567)</p>
        </div>

        {/* Projects */}
        <div>
          <h3 className="text-[15px] font-bold mb-3" style={{ color: 'var(--text-primary)' }}>โครงการที่มี Credit ขาย</h3>
          <div className="space-y-3">
            {available.map(p => (
              <div key={p.id} className="card p-4">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full" style={{ background: 'rgba(44,95,45,0.1)', color: '#2C5F2D' }}>{FOREST_TYPE_LABELS[p.forest_type]}</span>
                  {p.methodology === 'T-VER-P-METH-13-02' && <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: 'rgba(74,29,140,0.1)', color: '#4A1D8C' }}>CORSIA</span>}
                </div>
                <h4 className="text-[15px] font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>{p.name_th}</h4>
                <div className="flex items-center gap-1 mt-1 mb-3">
                  <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
                  <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>{p.province}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[20px] font-bold" style={{ color: '#1E4D8C' }}>{p.total_issued_tco2.toLocaleString()}</span>
                    <span className="text-[12px] ml-1" style={{ color: 'var(--text-muted)' }}>tCO₂</span>
                  </div>
                  <button onClick={() => setSheet(p)} className="press flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-[13px] font-bold" style={{ background: '#1E4D8C' }}>
                    <ShoppingCart className="w-4 h-4" /> ติดต่อซื้อ
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
