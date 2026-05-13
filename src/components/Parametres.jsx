import { COLORS, S } from '../styles/theme.js'

export default function Parametres() {
  return (
    <div style={{ maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* Salon info */}
      <div style={S.card}>
        <div style={S.cardTitle}>🏪 Informations du salon</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            ['Nom du salon',      'Institut Pure'],
            ['Email de contact',  'contact@institutpure.fr'],
            ['Adresse',           '12 rue de la Paix, 75001 Paris'],
            ['Téléphone',         '01 23 45 67 89'],
          ].map(([label, val]) => (
            <div key={label}>
              <label style={S.label}>{label}</label>
              <input style={S.input} defaultValue={val} />
            </div>
          ))}
          <button style={S.btn('primary')}>✓ Enregistrer</button>
        </div>
      </div>

      {/* Subscription */}
      <div style={S.card}>
        <div style={S.cardTitle}>💳 Abonnement</div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          paddingBottom: 14, borderBottom: `1px solid ${COLORS.border}`, marginBottom: 12,
        }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>Plan PRO</div>
            <div style={{ fontSize: 11, color: COLORS.muted }}>3 consentements inclus</div>
          </div>
          <span style={S.badge('Signé')}>Actif</span>
        </div>
        <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 14 }}>
          Prochain renouvellement : 01/06/2025 · 19,99€ TTC
        </div>
        <button style={S.btn('gold')}>🚀 Passer au Premium · 49,99€/mois</button>
      </div>
    </div>
  )
}
