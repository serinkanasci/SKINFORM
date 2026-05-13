import { COLORS, S } from '../styles/theme.js'

export default function Equipe({ team, onAdd }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 14 }}>
      {team.map((m) => (
        <div key={m.id} style={{ ...S.card, textAlign: 'center', padding: '24px 20px' }}>
          <div style={{
            width: 52, height: 52, borderRadius: '50%',
            background: m.color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, fontWeight: 600, color: '#fff',
            margin: '0 auto 12px',
          }}>
            {m.initials}
          </div>
          <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 3 }}>{m.name}</div>
          <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 12 }}>{m.role}</div>
          <div style={{ fontSize: 11, color: COLORS.muted }}>📄 {m.forms} formulaires envoyés</div>
        </div>
      ))}

      {/* Add card */}
      <div
        onClick={onAdd}
        style={{
          background: 'transparent',
          border: `1.5px dashed ${COLORS.border}`,
          borderRadius: 12,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          minHeight: 170, gap: 8,
          cursor: 'pointer', color: COLORS.muted, fontSize: 13,
          transition: 'border-color 0.15s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = COLORS.gold)}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = COLORS.border)}
      >
        <div style={{ fontSize: 28 }}>+</div>
        <div>Ajouter un membre</div>
      </div>
    </div>
  )
}
