import { useState } from 'react'
import { COLORS, S } from '../styles/theme.js'
import { TEMPLATES } from '../data/index.js'

export default function NouveauFormulaire({ team, onSend }) {
  const [form, setForm] = useState({
    nom: '',
    email: '',
    tel: '',
    praticien: team[0]?.name || '',
    template: 'laser',
  })

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const setTemplate = (id) => setForm((f) => ({ ...f, template: id }))

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

      {/* LEFT */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* Client info */}
        <div style={S.card}>
          <div style={S.cardTitle}>👤 Informations client</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label style={S.label}>Nom complet</label>
              <input style={S.input} placeholder="Marie Dupont" value={form.nom} onChange={set('nom')} />
            </div>
            <div>
              <label style={S.label}>Email</label>
              <input style={S.input} type="email" placeholder="marie@email.fr" value={form.email} onChange={set('email')} />
            </div>
            <div>
              <label style={S.label}>Téléphone</label>
              <input style={S.input} placeholder="06 00 00 00 00" value={form.tel} onChange={set('tel')} />
            </div>
            <div>
              <label style={S.label}>Praticien assigné</label>
              <select style={S.select} value={form.praticien} onChange={set('praticien')}>
                {team.map((m) => (
                  <option key={m.id} value={m.name}>{m.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Template choice */}
        <div style={S.card}>
          <div style={S.cardTitle}>📋 Type de consentement</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {TEMPLATES.map((t) => (
              <div
                key={t.id}
                onClick={() => setTemplate(t.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '10px 14px', borderRadius: 8, cursor: 'pointer',
                  border: `1.5px solid ${form.template === t.id ? COLORS.gold : COLORS.border}`,
                  background: form.template === t.id ? '#fdf8f0' : COLORS.white,
                  transition: 'all 0.15s',
                }}
              >
                <div style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: COLORS.cream,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                }}>
                  {t.icon}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: COLORS.muted }}>{t.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT – preview */}
      <div style={S.card}>
        <div style={S.cardTitle}>👁️ Aperçu du formulaire</div>
        <div style={{ background: COLORS.cream, borderRadius: 8, padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {['Date de naissance', 'Antécédents médicaux', 'Médicaments en cours', 'Allergies connues'].map((f) => (
            <div key={f}>
              <div style={{ fontSize: 10, fontWeight: 500, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>{f}</div>
              <div style={{ height: f === 'Antécédents médicaux' ? 44 : 30, border: `1px solid ${COLORS.border}`, borderRadius: 6, background: COLORS.white }} />
            </div>
          ))}
          <div>
            <div style={{ fontSize: 10, fontWeight: 500, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>Signature électronique</div>
            <div style={{
              height: 70, border: `1.5px dashed ${COLORS.gold}`, borderRadius: 6,
              background: COLORS.white,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: COLORS.gold, fontSize: 13,
            }}>
              ✍️ Zone de signature
            </div>
          </div>
        </div>
        <button
          style={{ ...S.btn('primary'), width: '100%', justifyContent: 'center', marginTop: 16 }}
          onClick={() => onSend(form)}
        >
          📤 Envoyer le lien de signature
        </button>
      </div>
    </div>
  )
}
