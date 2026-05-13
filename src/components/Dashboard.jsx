import { COLORS, S } from '../styles/theme.js'
import ClientTable from './ClientTable.jsx'

export default function Dashboard({ clients, onNav, onLink }) {
  const signed  = clients.filter((c) => c.status === 'Signé').length
  const pending = clients.filter((c) => c.status === 'En attente').length
  const rate    = clients.length > 0 ? Math.round((signed / clients.length) * 100) : 0

  const stats = [
    { label: 'Formulaires envoyés', value: clients.length, sub: 'ce mois-ci' },
    { label: 'Consentements signés', value: signed, sub: `${rate}% taux de signature` },
    { label: 'En attente',           value: pending, sub: 'liens actifs' },
    { label: 'Clients total',        value: 142,     sub: 'au total' },
  ]

  return (
    <div>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 28 }}>
        {stats.map((s) => (
          <div key={s.label} style={S.statCard}>
            <div style={S.statLabel}>{s.label}</div>
            <div style={S.statValue}>{s.value}</div>
            <div style={S.statSub}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Recent */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>Derniers formulaires</div>
        <button style={{ ...S.btn('outline'), fontSize: 12 }} onClick={() => onNav('formulaires')}>
          Tout voir →
        </button>
      </div>

      <ClientTable rows={clients.slice(0, 4)} onLink={onLink} />
    </div>
  )
}
