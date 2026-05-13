import { useState } from 'react'
import { COLORS, S } from '../styles/theme.js'
import SignatureCanvas from './SignatureCanvas.jsx'

export default function ClientForm({ salonName, template, clientName, onBack }) {
  const [step, setStep] = useState('form')
  const [otpSent, setOtpSent] = useState(false)
  const [signed, setSigned] = useState(false)

  if (step === 'success') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8f5f0', padding: 24 }}>
        <div style={{ background: COLORS.white, borderRadius: 16, padding: '2.5rem 2rem', maxWidth: 480, width: '100%', textAlign: 'center', boxShadow: '0 4px 30px rgba(0,0,0,0.08)' }}>
          <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, marginBottom: 8 }}>Consentement signé</div>
          <div style={{ fontSize: 13, color: '#666', lineHeight: 1.7, marginBottom: 20 }}>
            Votre consentement a été signé et archivé en toute sécurité.<br />Une copie vous sera envoyée par email.
          </div>
          <div style={{ background: COLORS.successBg, borderRadius: 8, padding: '12px 16px', fontSize: 12, color: COLORS.success }}>
            🛡️ Document signé le {new Date().toLocaleDateString('fr-FR')} · Archivé RGPD
          </div>
          <button style={{ ...S.btn('outline'), marginTop: 20 }} onClick={onBack}>← Retour au dashboard</button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8f5f0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ background: COLORS.white, borderRadius: 16, padding: '2rem', maxWidth: 520, width: '100%', boxShadow: '0 4px 30px rgba(0,0,0,0.08)' }}>

        {/* Header */}
        <div style={{ marginBottom: 24, paddingBottom: 16, borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: COLORS.navy, marginBottom: 2 }}>Skinform</div>
          <div style={{ fontSize: 10, color: COLORS.muted, letterSpacing: 2, textTransform: 'uppercase' }}>Formulaire de consentement</div>
          <div style={{ fontSize: 13, fontWeight: 500, color: '#555', marginTop: 6 }}>{salonName} · {template}</div>
        </div>

        {/* Infos client */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 10, fontWeight: 500, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Vos informations</div>
          <input style={{ ...S.input, marginBottom: 8 }} defaultValue={clientName} readOnly />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <input style={S.input} type="date" />
            <input style={S.input} placeholder="Téléphone" />
          </div>
        </div>

        {/* Médical */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 10, fontWeight: 500, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Informations médicales</div>
          {['Antécédents médicaux', 'Médicaments en cours', 'Allergies connues'].map((f) => (
            <div key={f} style={{ marginBottom: 8 }}>
              <label style={{ ...S.label, textTransform: 'none', letterSpacing: 0, fontSize: 12, marginBottom: 4 }}>{f}</label>
              <input style={S.input} placeholder="Aucun" />
            </div>
          ))}
        </div>

        {/* Texte consentement */}
        <div style={{ background: COLORS.cream, borderRadius: 8, padding: '12px 14px', fontSize: 12, lineHeight: 1.7, color: '#555', marginBottom: 20 }}>
          Je soussigné(e) confirme avoir été informé(e) des risques liés au traitement. Je certifie que les informations fournies sont exactes et consens librement à ce traitement.
        </div>

        {/* OTP */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 10, fontWeight: 500, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Vérification identité</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input style={{ ...S.input, textAlign: 'center', letterSpacing: 6, fontSize: 18, fontWeight: 500 }} placeholder="- - - -" maxLength={4} />
            <button
              style={{
                ...S.btn(otpSent ? 'outline' : 'primary'),
                flexShrink: 0,
                ...(otpSent ? { background: COLORS.successBg, color: COLORS.success, border: 'none' } : {}),
              }}
              onClick={() => setOtpSent(true)}
            >
              {otpSent ? '✓ Envoyé' : 'Envoyer le code'}
            </button>
          </div>
          <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 6 }}>Un code à 4 chiffres sera envoyé à votre adresse email.</div>
        </div>

        {/* Signature */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 10, fontWeight: 500, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Signature manuscrite</div>
          <SignatureCanvas onSigned={setSigned} />
        </div>

        <button
          style={{ ...S.btn('primary'), width: '100%', justifyContent: 'center', opacity: signed ? 1 : 0.45, cursor: signed ? 'pointer' : 'not-allowed' }}
          onClick={() => signed && setStep('success')}
        >
          ✔ Valider et signer le consentement
        </button>
      </div>
    </div>
  )
}
