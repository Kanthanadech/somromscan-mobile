'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth, ROLE_HOME } from '@/lib/auth'

export default function Home() {
  const router = useRouter()
  const { user } = useAuth()
  useEffect(() => {
    if (user) router.replace(ROLE_HOME[user.role])
    else router.replace('/select-role')
  }, [user, router])
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-10 h-10 rounded-full border-3 border-t-transparent animate-spin" style={{ borderColor: '#2C5F2D', borderTopColor: 'transparent' }} />
    </div>
  )
}
