'use client'
import { useRouter } from 'next/navigation'
import { UserRole } from '@/lib/auth'
import { Leaf, ShoppingCart, ClipboardCheck, Building2, ChevronRight, TreePine } from 'lucide-react'

const ROLES = [
  { id: 'farmer' as UserRole, icon: Leaf, title: 'ผู้พัฒนาโครงการ', sub: 'เกษตรกร / สหกรณ์', desc: 'บันทึกข้อมูลต้นไม้ ติดตามคาร์บอนเครดิต', color: '#2C5F2D', bg: 'rgba(44,95,45,0.1)' },
  { id: 'buyer' as UserRole, icon: ShoppingCart, title: 'ผู้ซื้อคาร์บอนเครดิต', sub: 'บริษัท / องค์กร', desc: 'ซื้อ T-VER เพื่อ offset GHG หรือ ESG', color: '#1E4D8C', bg: 'rgba(30,77,140,0.1)' },
  { id: 'vvb' as UserRole, icon: ClipboardCheck, title: 'ผู้ประเมินภายนอก', sub: 'VVB', desc: 'Validate และ Verify โครงการ T-VER', color: '#7B3F00', bg: 'rgba(123,63,0,0.1)' },
  { id: 'tgo_admin' as UserRole, icon: Building2, title: 'เจ้าหน้าที่ อบก.', sub: 'TGO Admin', desc: 'ภาพรวมตลาด T-VER ระดับชาติ', color: '#4A1D8C', bg: 'rgba(74,29,140,0.1)' },
]

export default function SelectRole() {
  const router = useRouter()
  return (
    <div className="min-h-screen pb-8">
      {/* Hero */}
      <div className="hero-gradient px-6 pt-12 pb-8 rounded-b-[32px]">
        <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center mb-4">
          <TreePine className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-white text-[26px] font-bold leading-tight">SomromScan</h1>
        <p className="text-white/80 text-[14px] mt-1">MRV Platform • T-VER Carbon Credit</p>
        <div className="inline-flex items-center gap-1.5 mt-4 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur">
          <Leaf className="w-3.5 h-3.5 text-white" />
          <span className="text-white text-[12px] font-medium">ระบบ MRV ดิจิทัลสำหรับตลาดคาร์บอนไทย</span>
        </div>
      </div>

      {/* Role cards */}
      <div className="px-5 mt-6">
        <h2 className="text-[17px] font-bold mb-1" style={{ color: 'var(--text-primary)' }}>เลือกบทบาทของคุณ</h2>
        <p className="text-[13px] mb-4" style={{ color: 'var(--text-muted)' }}>แต่ละบทบาทมีฟีเจอร์เฉพาะสำหรับงานของคุณ</p>

        <div className="space-y-3 stagger">
          {ROLES.map((role) => {
            const Icon = role.icon
            return (
              <button
                key={role.id}
                onClick={() => router.push(`/login?role=${role.id}`)}
                className="press card w-full p-4 flex items-center gap-4 text-left"
              >
                <div className="w-13 h-13 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: role.bg, width: 52, height: 52 }}>
                  <Icon className="w-6 h-6" style={{ color: role.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[16px] font-bold" style={{ color: 'var(--text-primary)' }}>{role.title}</h3>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: role.bg, color: role.color }}>{role.sub}</span>
                  </div>
                  <p className="text-[12.5px] mt-0.5 leading-snug" style={{ color: 'var(--text-muted)' }}>{role.desc}</p>
                </div>
                <ChevronRight className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
              </button>
            )
          })}
        </div>

        <p className="text-center text-[12px] mt-6" style={{ color: 'var(--text-muted)' }}>
          ระบบ demo — รหัสผ่านทุกบัญชี <code className="px-1.5 py-0.5 rounded text-[11px]" style={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)' }}>password123</code>
        </p>
      </div>
    </div>
  )
}
