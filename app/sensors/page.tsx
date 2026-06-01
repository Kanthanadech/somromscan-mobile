'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { REAL_TVER_PROJECTS } from '@/lib/demo-data'
import TopBar from '@/components/TopBar'
import BottomNav from '@/components/BottomNav'
import { Activity, Ruler, TreePine, AlertTriangle, Wifi, Battery } from 'lucide-react'

const READINGS = [
  { id: 'S001', project: 'ป่าชุมชนแม่ฮ่องสอน', dbh: 28.4, height: 14.2, status: 'normal', battery: 87, date: '2 ชม.ที่แล้ว' },
  { id: 'S002', project: 'BCPG ป่าชายเลนระยอง', dbh: 15.7, height: 9.8, status: 'normal', battery: 92, date: '3 ชม.ที่แล้ว' },
  { id: 'S003', project: 'FIO ป่าเศรษฐกิจแพร่', dbh: 42.1, height: 18.5, status: 'anomaly', battery: 64, date: '5 ชม.ที่แล้ว' },
  { id: 'S004', project: 'สวนสมรมเกาะยอ', dbh: 9.3, height: 6.1, status: 'normal', battery: 78, date: '1 วันที่แล้ว' },
  { id: 'S005', project: 'ป่าต้นน้ำน่าน', dbh: 33.6, height: 16.0, status: 'normal', battery: 81, date: '1 วันที่แล้ว' },
  { id: 'S006', project: 'ป่าชายเลนกระบี่', dbh: 22.9, height: 12.4, status: 'normal', battery: 55, date: '2 วันที่แล้ว' },
]

export default function Sensors() {
  const { user } = useAuth()
  const router = useRouter()
  useEffect(() => { if (!user) router.replace('/select-role') }, [user, router])
  if (!user) return null

  const total = 2439
  const recent = 142
  const anomalies = READINGS.filter(r => r.status === 'anomaly').length

  return (
    <div className="min-h-screen pb-safe">
      <TopBar title="ข้อมูลเซนเซอร์" subtitle="SomromScan Sensor V1 — IoT" />
      <div className="px-5 space-y-4 fade-in">
        {/* Summary */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'การวัดรวม', value: total.toLocaleString(), color: '#2C5F2D' },
            { label: '7 วันล่าสุด', value: recent, color: '#1E4D8C' },
            { label: 'Anomalies', value: anomalies, color: anomalies > 0 ? '#C75450' : '#2C5F2D' },
          ].map(s => (
            <div key={s.label} className="card p-3.5 text-center">
              <div className="text-[22px] font-bold" style={{ color: s.color }}>{s.value}</div>
              <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Device status card */}
        <div className="card p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'rgba(44,95,45,0.1)' }}>
              <Activity className="w-5 h-5" style={{ color: '#2C5F2D' }} />
            </div>
            <div className="flex-1">
              <p className="text-[14px] font-bold" style={{ color: 'var(--text-primary)' }}>SomromScan V1</p>
              <p className="text-[12px]" style={{ color: 'var(--text-muted)' }}>ESP32 + Ultrasonic + LoRa SX1276</p>
            </div>
            <span className="flex items-center gap-1 text-[11px] px-2 py-1 rounded-full" style={{ background: 'rgba(44,95,45,0.1)', color: '#2C5F2D' }}>
              <Wifi className="w-3 h-3" /> Online
            </span>
          </div>
          <div className="flex items-center gap-2 text-[12px]" style={{ color: 'var(--text-muted)' }}>
            <Battery className="w-4 h-4" /> เซนเซอร์ active 6 ตัว • ส่งข้อมูลผ่าน LoRa
          </div>
        </div>

        {/* Readings list */}
        <div>
          <h3 className="text-[15px] font-bold mb-3" style={{ color: 'var(--text-primary)' }}>การวัดล่าสุด</h3>
          <div className="space-y-2.5">
            {READINGS.map(r => (
              <div key={r.id} className="card p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {r.status === 'anomaly' ? <AlertTriangle className="w-4 h-4" style={{ color: '#C75450' }} /> : <Activity className="w-4 h-4" style={{ color: '#2C5F2D' }} />}
                    <span className="text-[14px] font-bold" style={{ color: 'var(--text-primary)' }}>{r.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 text-[11px]" style={{ color: r.battery < 60 ? '#D4A437' : 'var(--text-muted)' }}>
                      <Battery className="w-3.5 h-3.5" />{r.battery}%
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full font-medium" style={{ background: r.status === 'anomaly' ? 'rgba(199,84,80,0.1)' : 'rgba(44,95,45,0.1)', color: r.status === 'anomaly' ? '#C75450' : '#2C5F2D' }}>
                      {r.status === 'anomaly' ? 'ผิดปกติ' : 'ปกติ'}
                    </span>
                  </div>
                </div>
                <p className="text-[12px] mb-2" style={{ color: 'var(--text-muted)' }}>{r.project}</p>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-[13px]" style={{ color: 'var(--text-secondary)' }}><Ruler className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />DBH {r.dbh} cm</span>
                  <span className="flex items-center gap-1.5 text-[13px]" style={{ color: 'var(--text-secondary)' }}><TreePine className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />สูง {r.height} m</span>
                  <span className="text-[11px] ml-auto" style={{ color: 'var(--text-muted)' }}>{r.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
