export const dynamic = 'force-dynamic'

async function getCertificates() {
  const res = await fetch('http://localhost:3000/api/test', {
    cache: 'no-store',
  })
  return res.json()
}

export default async function Home() {
  const certificates = await getCertificates()

  return (
    <main style={{ padding: 40 }}>
      <h1>📜 My Certificates</h1>

      {certificates.length === 0 && <p>No certificates yet.</p>}

      <ul>
        {certificates.map((cert: any) => (
          <li key={cert.id} style={{ marginBottom: 16 }}>
            <strong>{cert.title}</strong><br />
            <span>{cert.issuer}</span><br />
            <small>{cert.issued_at}</small><br />
            <a href={cert.credential_url} target="_blank">
              View Credential
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
