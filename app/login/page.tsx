'use client'
import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth, UserRole, ROLE_HOME } from '@/lib/auth'
import { ChevronLeft, Eye, EyeOff, TreePine } from 'lucide-react'

const ROLE_INFO: Record<string, { email: string; color: string; label: string }> = {
  farmer: { email: 'farmer@somromscan.th', color: '#2C5F2D', label: 'ผู้พัฒนาโครงการ' },
  buyer: { email: 'buyer@ptt.co.th', color: '#1E4D8C', label: 'ผู้ซื้อคาร์บอนเครดิต' },
  vvb: { email: 'vvb@psu.ac.th', color: '#7B3F00', label: 'ผู้ประเมินภายนอก (VVB)' },
  tgo_admin: { email: 'tgo@tgo.or.th', color: '#4A1D8C', label: 'เจ้าหน้าที่ อบก.' },
}

function LoginForm() {
  const router = useRouter()
  const params = useSearchParams()
  const { login } = useAuth()
  const role = params.get('role') || 'farmer'
  const info = ROLE_INFO[role] || ROLE_INFO.farmer

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => { setEmail(info.email); setPassword('password123') }, [info.email])

  const handleLogin = () => {
    setError('')
    if (login(email, password)) {
      router.replace(ROLE_HOME[role as UserRole] || '/dashboard')
    } else {
      setError('อีเมลหรือรหัสผ่านไม่ถูกต้อง')
    }
  }

  return (
    <div className="min-h-screen flex flex-col px-6">
      <button onClick={() => router.push('/select-role')} className="press w-10 h-10 rounded-full flex items-center justify-center mt-4" style={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)' }}>
        <ChevronLeft className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
      </button>

      <div className="flex-1 flex flex-col justify-center -mt-10">
        <div className="w-16 h-16 rounded-3xl flex items-center justify-center mb-5" style={{ background: info.color }}>
          <TreePine className="w-9 h-9 text-white" />
        </div>
        <h1 className="text-[28px] font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>เข้าสู่ระบบ</h1>
        <p className="text-[14px] mt-1 mb-8" style={{ color: info.color, fontWeight: 600 }}>{info.label}</p>

        <div className="space-y-4">
          <div>
            <label className="text-[13px] font-medium mb-1.5 block" style={{ color: 'var(--text-secondary)' }}>อีเมล</label>
            <input
              type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3.5 rounded-2xl text-[15px] outline-none"
              style={{ background: 'var(--input-bg)', border: '0.5px solid var(--border-color)', color: 'var(--text-primary)' }}
            />
          </div>
          <div>
            <label className="text-[13px] font-medium mb-1.5 block" style={{ color: 'var(--text-secondary)' }}>รหัสผ่าน</label>
            <div className="relative">
              <input
                type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3.5 pr-12 rounded-2xl text-[15px] outline-none"
                style={{ background: 'var(--input-bg)', border: '0.5px solid var(--border-color)', color: 'var(--text-primary)' }}
              />
              <button onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2">
                {show ? <EyeOff className="w-5 h-5" style={{ color: 'var(--text-muted)' }} /> : <Eye className="w-5 h-5" style={{ color: 'var(--text-muted)' }} />}
              </button>
            </div>
          </div>

          {error && <p className="text-[13px] text-red-500">{error}</p>}

          <button onClick={handleLogin} className="press w-full py-4 rounded-2xl text-white text-[16px] font-bold mt-2" style={{ background: info.color }}>
            เข้าสู่ระบบ
          </button>
        </div>

        <div className="mt-6 p-3.5 rounded-2xl" style={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-color)' }}>
          <p className="text-[12px] text-center" style={{ color: 'var(--text-muted)' }}>
            บัญชีทดสอบกรอกให้อัตโนมัติแล้ว — กดเข้าสู่ระบบได้เลย
          </p>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: '#2C5F2D', borderTopColor: 'transparent' }} /></div>}>
      <LoginForm />
    </Suspense>
  )
}
