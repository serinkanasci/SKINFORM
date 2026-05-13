import { COLORS, S } from '../styles/theme.js'

export default function ClientTable({ rows, onLink }) {
  return (
    <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
            {['Client', 'Praticien', 'Formulaire', 'Date', 'Statut', ''].map((h) => (
              <th key={h} style={{
                padding: '10px 16px', textAlign: 'left',
                fontSize: 11, fontWeight: 500,
                color: COLORS.muted,
                textTransform: 'uppercase', letterSpacing: 0.5,
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
              <td style={{ padding: '12px 16px' }}>
                <div style={{ fontWeight: 500, fontSize: 13 }}>{r.name}</div>
                <div style={{ fontSize: 11, color: COLORS.muted }}>{r.email}</div>
              </td>
              <td style={{ padding: '12px 16px', fontSize: 13 }}>{r.praticien}</td>
              <td style={{ padding: '12px 16px', fontSize: 13 }}>{r.template}</td>
              <td style={{ padding: '12px 16px', fontSize: 13, color: COLORS.muted }}>{r.date}</td>
              <td style={{ padding: '12px 16px' }}>
                <span style={S.badge(r.status)}>{r.status}</span>
              </td>
              <td style={{ padding: '12px 16px' }}>
                <button style={S.btn('outline')} onClick={() => onLink(r)}>🔗 Lien</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
