'use client'

import { useEffect, useState } from 'react'

export default function AdminPage() {
  const [certs, setCerts] = useState<any[]>([])

  useEffect(() => {
    if (localStorage.getItem('admin') !== 'true') {
      window.location.href = '/admin/login'
    }
  }, [])

  useEffect(() => {
    fetch('/api/test')
      .then(res => res.json())
      .then(setCerts)
  }, [])

  return (
    <main style={{ padding: 40 }}>
      <h1>🛠 Admin Dashboard</h1>

      <ul>
        {certs.map(cert => (
          <li key={cert.id}>
            <strong>{cert.title}</strong> — {cert.issuer}
          </li>
        ))}
      </ul>
    </main>
  )
}
