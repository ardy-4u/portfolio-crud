'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const router = useRouter()

  const login = () => {
    if (email === process.env.NEXT_PUBLIC_ADMIN_EMAIL) {
      localStorage.setItem('admin', 'true')
      router.push('/admin')
    } else {
      alert('Unauthorized')
    }
  }

  return (
    <main style={{ padding: 40 }}>
      <h1>🔐 Admin Login</h1>
      <input
        placeholder="Admin Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <button onClick={login}>Login</button>
    </main>
  )
}
