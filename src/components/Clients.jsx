import { useState } from 'react'
import { S } from '../styles/theme.js'
import ClientTable from './ClientTable.jsx'

export default function Clients({ clients, onLink }) {
  const [search, setSearch] = useState('')

  const filtered = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <input
        style={{ ...S.input, marginBottom: 16 }}
        placeholder="Rechercher un client par nom ou email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ClientTable rows={filtered} onLink={onLink} />
    </div>
  )
}
