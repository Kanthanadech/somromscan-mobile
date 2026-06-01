'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type UserRole = 'farmer' | 'buyer' | 'vvb' | 'tgo_admin'

export interface User {
  email: string
  name: string
  role: UserRole
  organization: string
}

const DEMO_USERS: Record<string, User> = {
  'farmer@somromscan.th': { email: 'farmer@somromscan.th', name: 'สมชาย ใจดี', role: 'farmer', organization: 'กลุ่มเกษตรกรสวนสมรมเกาะยอ' },
  'buyer@ptt.co.th': { email: 'buyer@ptt.co.th', name: 'วิภาดา ทรงพล', role: 'buyer', organization: 'PTT Public Company' },
  'vvb@psu.ac.th': { email: 'vvb@psu.ac.th', name: 'ดร.อนันต์ ตรวจสอบ', role: 'vvb', organization: 'PSU Verification Body' },
  'tgo@tgo.or.th': { email: 'tgo@tgo.or.th', name: 'เจ้าหน้าที่ อบก.', role: 'tgo_admin', organization: 'องค์การบริหารจัดการก๊าซเรือนกระจก' },
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType>({ user: null, login: () => false, logout: () => {} })

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? sessionStorage.getItem('somrom_user') : null
    if (stored) setUser(JSON.parse(stored))
  }, [])

  const login = (email: string, password: string) => {
    const u = DEMO_USERS[email.toLowerCase().trim()]
    if (u && password === 'password123') {
      setUser(u)
      sessionStorage.setItem('somrom_user', JSON.stringify(u))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem('somrom_user')
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)

export const ROLE_HOME: Record<UserRole, string> = {
  farmer: '/dashboard',
  buyer: '/buyer',
  vvb: '/vvb-portal',
  tgo_admin: '/tgo',
}
