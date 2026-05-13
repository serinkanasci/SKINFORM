import { useState } from 'react'
import { COLORS, S } from '../styles/theme.js'
import { DEMO_CREDENTIALS } from '../data/index.js'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState(DEMO_CREDENTIALS.email)
  const [password, setPassword] = useState(DEMO_CREDENTIALS.password)
  const [error, setError] = useState('')

  const submit = () => {
    if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
      onLogin()
    } else {
      setError('Identifiants incorrects. Utilisez les identifiants de démonstration.')
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: COLORS.cream,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{
        background: COLORS.white,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 16,
        padding: '2.5rem',
        width: '100%', maxWidth: 400,
      }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: COLORS.navy, marginBottom: 2 }}>
          Skinform
        </div>
        <div style={{ fontSize: 10, color: COLORS.muted, letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 28 }}>
          Espace salon
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={S.label}>Email</label>
          <input
            style={S.input}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="contact@monsalon.fr"
          />
        </div>

        <div style={{ marginBottom: 6 }}>
          <label style={S.label}>Mot de passe</label>
          <input
            style={S.input}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            placeholder="••••••••"
          />
        </div>

        {error && (
          <div style={{ fontSize: 12, color: COLORS.danger, marginBottom: 10 }}>{error}</div>
        )}

        <button
          style={{ ...S.btn('primary'), width: '100%', justifyContent: 'center', marginTop: 10 }}
          onClick={submit}
        >
          Connexion
        </button>

        <div style={{ fontSize: 11, color: COLORS.muted, textAlign: 'center', marginTop: 16 }}>
          Démo :{' '}
          <span style={{ color: COLORS.gold, fontWeight: 500 }}>{DEMO_CREDENTIALS.email}</span>
          {' / '}
          <span style={{ color: COLORS.gold, fontWeight: 500 }}>{DEMO_CREDENTIALS.password}</span>
        </div>
      </div>
    </div>
  )
}
