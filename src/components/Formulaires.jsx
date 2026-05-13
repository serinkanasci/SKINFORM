import { useState } from 'react'
import { COLORS, S } from '../styles/theme.js'
import ClientTable from './ClientTable.jsx'

const TABS = ['Tous', 'Signés', 'En attente', 'Expirés']

export default function Formulaires({ clients, onLink }) {
  const [tab, setTab] = useState('Tous')

  const filtered =
    tab === 'Tous'       ? clients :
    tab === 'Signés'     ? clients.filter((c) => c.status === 'Signé') :
    tab === 'En attente' ? clients.filter((c) => c.status === 'En attente') :
                           clients.filter((c) => c.status === 'Expiré')

  return (
    <div>
      <div style={{ display: 'flex', borderBottom: `1px solid ${COLORS.border}`, marginBottom: 20, gap: 4 }}>
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: '9px 16px', fontSize: 13, cursor: 'pointer',
              background: 'none', border: 'none',
              borderBottom: `2px solid ${tab === t ? COLORS.gold : 'transparent'}`,
              color: tab === t ? COLORS.text : COLORS.muted,
              fontWeight: tab === t ? 500 : 400,
              fontFamily: 'inherit', marginBottom: -1,
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <ClientTable rows={filtered} onLink={onLink} />
    </div>
  )
}
