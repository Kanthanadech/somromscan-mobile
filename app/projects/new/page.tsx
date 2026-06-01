'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { FOREST_TYPE_LABELS } from '@/lib/demo-data'
import TopBar from '@/components/TopBar'
import { CheckCircle2, TreePine } from 'lucide-react'

export default function NewProject() {
  const { user } = useAuth()
  const router = useRouter()
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({ name: '', province: '', forest_type: 'community', area: '', methodology: 'T-VER-P-METH-13-01' })

  useEffect(() => { if (!user) router.replace('/select-role') }, [user, router])
  if (!user) return null

  if (done) return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <CheckCircle2 className="w-20 h-20 mb-5" style={{ color: '#2C5F2D' }} />
      <h2 className="text-[22px] font-bold mb-2" style={{ color: 'var(--text-primary)' }}>สร้างโครงการสำเร็จ</h2>
      <p className="text-[14px] mb-8" style={{ color: 'var(--text-muted)' }}>โครงการของคุณถูกบันทึกเข้าระบบแล้ว</p>
      <button onClick={() => router.push('/projects')} className="press w-full py-4 rounded-2xl text-white text-[16px] font-bold" style={{ background: '#2C5F2D' }}>กลับไปหน้าโครงการ</button>
    </div>
  )

  const field = (label: string, key: keyof typeof form, placeholder: string, type = 'text') => (
    <div>
      <label className="text-[13px] font-medium mb-1.5 block" style={{ color: 'var(--text-secondary)' }}>{label}</label>
      <input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder}
        className="w-full px-4 py-3.5 rounded-2xl text-[15px] outline-none" style={{ background: 'var(--input-bg)', border: '0.5px solid var(--border-color)', color: 'var(--text-primary)' }} />
    </div>
  )

  return (
    <div className="min-h-screen pb-8">
      <TopBar title="เพิ่มโครงการใหม่" back />
      <div className="px-5 space-y-4 fade-in">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(44,95,45,0.1)' }}>
          <TreePine className="w-7 h-7" style={{ color: '#2C5F2D' }} />
        </div>
        {field('ชื่อโครงการ', 'name', 'เช่น ป่าชุมชนบ้าน...')}
        {field('จังหวัด', 'province', 'เช่น สงขลา')}
        <div>
          <label className="text-[13px] font-medium mb-1.5 block" style={{ color: 'var(--text-secondary)' }}>ประเภทป่า</label>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(FOREST_TYPE_LABELS).map(([k, v]) => (
              <button key={k} onClick={() => setForm({ ...form, forest_type: k })} className="press py-3 rounded-2xl text-[13px] font-medium"
                style={{ background: form.forest_type === k ? '#2C5F2D' : 'var(--bg-card)', color: form.forest_type === k ? '#fff' : 'var(--text-secondary)', border: `0.5px solid ${form.forest_type === k ? '#2C5F2D' : 'var(--border-color)'}` }}>
                {v}
              </button>
            ))}
          </div>
        </div>
        {field('พื้นที่ (ไร่)', 'area', 'เช่น 1000', 'number')}
        <button onClick={() => setDone(true)} disabled={!form.name || !form.province} className="press w-full py-4 rounded-2xl text-white text-[16px] font-bold mt-2 disabled:opacity-40" style={{ background: '#2C5F2D' }}>
          สร้างโครงการ
        </button>
      </div>
    </div>
  )
}
