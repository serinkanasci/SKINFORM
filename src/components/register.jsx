import { useState } from 'react'
import { COLORS, S } from '../styles/theme.js'

const PLANS = [
  {
    id: 'basic',
    name: 'Skinform Basic',
    price: '9,99',
    priceInt: 9.99,
    tagline: '1er mois à 1€',
    color: '#0ea5e9',
    consentements: '1 consentement',
    features: [
      '1 template de consentement',
      'Envoi par email',
      'Signature électronique',
      'Archivage sécurisé',
      '1 praticien',
    ],
    missing: ['Templates illimités', 'Photos avant/après', 'Fiches de suivi'],
  },
  {
    id: 'pro',
    name: 'Skinform Pro',
    price: '19,99',
    priceInt: 19.99,
    tagline: '1er mois à 1€',
    color: COLORS.gold,
    popular: true,
    consentements: '3 consentements',
    features: [
      '3 templates de consentement',
      'Envoi par email',
      'Signature électronique',
      'Archivage sécurisé',
      "Jusqu'à 5 praticiens",
      'Génération PDF',
    ],
    missing: ['Photos avant/après', 'Fiches de suivi'],
  },
  {
    id: 'premium',
    name: 'Skinform Premium',
    price: '49,99',
    priceInt: 49.99,
    tagline: '1er mois à 1€',
    color: '#7c3aed',
    consentements: 'Tous les consentements',
    features: [
      'Templates illimités',
      'Envoi par email',
      'Signature électronique',
      'Archivage sécurisé',
      'Praticiens illimités',
      'Génération PDF',
      'Photos avant/après',
      'Fiches de suivi clients',
      'Support prioritaire',
    ],
    missing: [],
  },
]

const STEPS = ['Votre salon', 'Choisir un plan', 'Paiement', 'Confirmation']

function StepIndicator({ current }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginBottom: 36 }}>
      {STEPS.map((label, i) => (
        <div key={label} style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: i < current ? COLORS.success : i === current ? COLORS.navy : COLORS.border,
              color: i <= current ? '#fff' : COLORS.muted,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 600, transition: 'all 0.2s',
            }}>
              {i < current ? '✓' : i + 1}
            </div>
            <div style={{ fontSize: 10, color: i === current ? COLORS.navy : COLORS.muted, fontWeight: i === current ? 500 : 400, whiteSpace: 'nowrap' }}>
              {label}
            </div>
          </div>
          {i < STEPS.length - 1 && (
            <div style={{ width: 60, height: 1, background: i < current ? COLORS.success : COLORS.border, margin: '0 4px', marginBottom: 20, transition: 'all 0.2s' }} />
          )}
        </div>
      ))}
    </div>
  )
}

export default function Register({ onBack, onSuccess }) {
  const [step, setStep] = useState(0)
  const [selectedPlan, setSelectedPlan] = useState('pro')
  const [salonForm, setSalonForm] = useState({ name: '', email: '', tel: '', password: '', confirm: '' })
  const [payForm, setPayForm] = useState({ card: '', expiry: '', cvv: '', holder: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const setSF = (k) => (e) => setSalonForm((f) => ({ ...f, [k]: e.target.value }))
  const setPF = (k) => (e) => {
    let v = e.target.value
    if (k === 'card')   v = v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
    if (k === 'expiry') v = v.replace(/\D/g, '').slice(0, 4).replace(/(.{2})/, '$1/')
    if (k === 'cvv')    v = v.replace(/\D/g, '').slice(0, 3)
    setPayForm((f) => ({ ...f, [k]: v }))
  }

  const validateSalon = () => {
    const e = {}
    if (!salonForm.name.trim())     e.name     = 'Requis'
    if (!salonForm.email.includes('@')) e.email = 'Email invalide'
    if (salonForm.password.length < 6) e.password = 'Min. 6 caractères'
    if (salonForm.password !== salonForm.confirm) e.confirm = 'Les mots de passe ne correspondent pas'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validatePay = () => {
    const e = {}
    if (payForm.card.replace(/\s/g, '').length < 16) e.card = 'Numéro invalide'
    if (payForm.expiry.length < 5) e.expiry = 'Invalide'
    if (payForm.cvv.length < 3)    e.cvv    = 'Invalide'
    if (!payForm.holder.trim())    e.holder  = 'Requis'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const nextStep = () => {
    if (step === 0 && !validateSalon()) return
    if (step === 2) {
      if (!validatePay()) return
      setLoading(true)
      setTimeout(() => { setLoading(false); setStep(3) }, 2000)
      return
    }
    setStep((s) => s + 1)
  }

  const plan = PLANS.find((p) => p.id === selectedPlan)

  return (
    <div style={{ minHeight: '100vh', background: COLORS.cream, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>

      {/* Logo */}
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: COLORS.navy }}>Skinform</div>
        <div style={{ fontSize: 10, color: COLORS.muted, letterSpacing: 2.5, textTransform: 'uppercase', marginTop: 2 }}>Créer votre compte</div>
      </div>

      <StepIndicator current={step} />

      {/* ── STEP 0 : infos salon ── */}
      {step === 0 && (
        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: '2rem', width: '100%', maxWidth: 440 }}>
          <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 20 }}>Informations de votre salon</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label style={S.label}>Nom du salon *</label>
              <input style={{ ...S.input, borderColor: errors.name ? COLORS.danger : COLORS.border }} placeholder="Institut Pure" value={salonForm.name} onChange={setSF('name')} />
              {errors.name && <div style={{ fontSize: 11, color: COLORS.danger, marginTop: 3 }}>{errors.name}</div>}
            </div>
            <div>
              <label style={S.label}>Email professionnel *</label>
              <input style={{ ...S.input, borderColor: errors.email ? COLORS.danger : COLORS.border }} type="email" placeholder="contact@monsalon.fr" value={salonForm.email} onChange={setSF('email')} />
              {errors.email && <div style={{ fontSize: 11, color: COLORS.danger, marginTop: 3 }}>{errors.email}</div>}
            </div>
            <div>
              <label style={S.label}>Téléphone</label>
              <input style={S.input} placeholder="06 00 00 00 00" value={salonForm.tel} onChange={setSF('tel')} />
            </div>
            <div>
              <label style={S.label}>Mot de passe *</label>
              <input style={{ ...S.input, borderColor: errors.password ? COLORS.danger : COLORS.border }} type="password" placeholder="Min. 6 caractères" value={salonForm.password} onChange={setSF('password')} />
              {errors.password && <div style={{ fontSize: 11, color: COLORS.danger, marginTop: 3 }}>{errors.password}</div>}
            </div>
            <div>
              <label style={S.label}>Confirmer le mot de passe *</label>
              <input style={{ ...S.input, borderColor: errors.confirm ? COLORS.danger : COLORS.border }} type="password" placeholder="••••••••" value={salonForm.confirm} onChange={setSF('confirm')} />
              {errors.confirm && <div style={{ fontSize: 11, color: COLORS.danger, marginTop: 3 }}>{errors.confirm}</div>}
            </div>
          </div>
          <button style={{ ...S.btn('primary'), width: '100%', justifyContent: 'center', marginTop: 20 }} onClick={nextStep}>Continuer →</button>
          <div style={{ textAlign: 'center', marginTop: 14 }}>
            <span style={{ fontSize: 12, color: COLORS.muted, cursor: 'pointer' }} onClick={onBack}>← Retour à la connexion</span>
          </div>
        </div>
      )}

      {/* ── STEP 1 : choix du plan ── */}
      {step === 1 && (
        <div style={{ width: '100%', maxWidth: 860 }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 6 }}>Choisissez votre plan</div>
            <div style={{ fontSize: 13, color: COLORS.muted }}>Sans engagement · 1er mois à 1€ · Résiliable à tout moment</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
            {PLANS.map((p) => (
              <div
                key={p.id}
                onClick={() => setSelectedPlan(p.id)}
                style={{
                  background: COLORS.white,
                  border: `2px solid ${selectedPlan === p.id ? p.color : COLORS.border}`,
                  borderRadius: 14, padding: '24px 20px', cursor: 'pointer',
                  position: 'relative', transition: 'all 0.15s',
                  boxShadow: selectedPlan === p.id ? `0 4px 20px ${p.color}30` : 'none',
                }}
              >
                {p.popular && (
                  <div style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)', background: COLORS.gold, color: COLORS.navy, fontSize: 10, fontWeight: 600, padding: '3px 12px', borderRadius: 20, whiteSpace: 'nowrap', letterSpacing: 0.5 }}>
                    LE PLUS POPULAIRE
                  </div>
                )}
                <div style={{ width: 36, height: 36, borderRadius: 10, background: p.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                  <div style={{ width: 14, height: 14, borderRadius: '50%', background: p.color }} />
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 14 }}>{p.consentements}</div>
                <div style={{ marginBottom: 16 }}>
                  <span style={{ fontSize: 28, fontWeight: 600, color: COLORS.navy }}>{p.price}€</span>
                  <span style={{ fontSize: 12, color: COLORS.muted }}> TTC/mois</span>
                  <div style={{ fontSize: 11, color: p.color, fontWeight: 500, marginTop: 2 }}>{p.tagline}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {p.features.map((f) => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12 }}>
                      <span style={{ color: COLORS.success, flexShrink: 0 }}>✓</span>{f}
                    </div>
                  ))}
                  {p.missing.map((f) => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, opacity: 0.4 }}>
                      <span style={{ flexShrink: 0 }}>✕</span>{f}
                    </div>
                  ))}
                </div>
                {selectedPlan === p.id && (
                  <div style={{ marginTop: 16, textAlign: 'center', fontSize: 12, fontWeight: 500, color: p.color }}>✓ Sélectionné</div>
                )}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button style={S.btn('outline')} onClick={() => setStep(0)}>← Retour</button>
            <button style={{ ...S.btn('primary'), padding: '10px 32px' }} onClick={nextStep}>
              Continuer avec {plan.name} →
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 2 : paiement ── */}
      {step === 2 && (
        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: '2rem', width: '100%', maxWidth: 440 }}>
          {/* Récap plan */}
          <div style={{ background: COLORS.cream, borderRadius: 10, padding: '14px 16px', marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{plan.name}</div>
              <div style={{ fontSize: 11, color: COLORS.muted }}>{plan.consentements}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 18, fontWeight: 600 }}>1,00€</div>
              <div style={{ fontSize: 10, color: COLORS.muted }}>puis {plan.price}€/mois</div>
            </div>
          </div>

          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 16 }}>Informations de paiement</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label style={S.label}>Titulaire de la carte *</label>
              <input style={{ ...S.input, borderColor: errors.holder ? COLORS.danger : COLORS.border }} placeholder="Marie Dupont" value={payForm.holder} onChange={setPF('holder')} />
              {errors.holder && <div style={{ fontSize: 11, color: COLORS.danger, marginTop: 3 }}>{errors.holder}</div>}
            </div>
            <div>
              <label style={S.label}>Numéro de carte *</label>
              <input style={{ ...S.input, borderColor: errors.card ? COLORS.danger : COLORS.border, letterSpacing: 2, fontFamily: 'monospace' }} placeholder="0000 0000 0000 0000" value={payForm.card} onChange={setPF('card')} />
              {errors.card && <div style={{ fontSize: 11, color: COLORS.danger, marginTop: 3 }}>{errors.card}</div>}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={S.label}>Date d'expiration *</label>
                <input style={{ ...S.input, borderColor: errors.expiry ? COLORS.danger : COLORS.border }} placeholder="MM/AA" value={payForm.expiry} onChange={setPF('expiry')} />
                {errors.expiry && <div style={{ fontSize: 11, color: COLORS.danger, marginTop: 3 }}>{errors.expiry}</div>}
              </div>
              <div>
                <label style={S.label}>CVV *</label>
                <input style={{ ...S.input, borderColor: errors.cvv ? COLORS.danger : COLORS.border }} placeholder="123" value={payForm.cvv} onChange={setPF('cvv')} />
                {errors.cvv && <div style={{ fontSize: 11, color: COLORS.danger, marginTop: 3 }}>{errors.cvv}</div>}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 16, marginBottom: 16, fontSize: 11, color: COLORS.muted }}>
            <span>🔒</span> Paiement sécurisé SSL · Aucune donnée stockée
          </div>

          <button
            style={{ ...S.btn('primary'), width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1 }}
            onClick={nextStep}
            disabled={loading}
          >
            {loading ? '⏳ Traitement en cours...' : `Payer 1,00€ et activer mon compte`}
          </button>

          <button style={{ ...S.btn('outline'), width: '100%', justifyContent: 'center', marginTop: 10 }} onClick={() => setStep(1)}>← Changer de plan</button>
        </div>
      )}

      {/* ── STEP 3 : confirmation ── */}
      {step === 3 && (
        <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: '2.5rem 2rem', width: '100%', maxWidth: 440, textAlign: 'center' }}>
          <div style={{ fontSize: 52, marginBottom: 16 }}>🎉</div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, marginBottom: 8 }}>Compte activé !</div>
          <div style={{ fontSize: 13, color: COLORS.muted, lineHeight: 1.7, marginBottom: 24 }}>
            Bienvenue sur Skinform, <strong>{salonForm.name}</strong> !<br />
            Votre compte <strong>{plan.name}</strong> est actif.<br />
            Un email de confirmation a été envoyé à <strong>{salonForm.email}</strong>.
          </div>
          <div style={{ background: COLORS.cream, borderRadius: 10, padding: '14px 16px', marginBottom: 24, textAlign: 'left' }}>
            <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 8 }}>Récapitulatif</div>
            <div style={{ fontSize: 12, color: COLORS.muted, display: 'flex', justifyContent: 'space-between' }}><span>Plan</span><span style={{ color: COLORS.text, fontWeight: 500 }}>{plan.name}</span></div>
            <div style={{ fontSize: 12, color: COLORS.muted, display: 'flex', justifyContent: 'space-between', marginTop: 4 }}><span>1er mois</span><span style={{ color: COLORS.success, fontWeight: 500 }}>1,00€ ✓ Payé</span></div>
            <div style={{ fontSize: 12, color: COLORS.muted, display: 'flex', justifyContent: 'space-between', marginTop: 4 }}><span>À partir du mois 2</span><span style={{ color: COLORS.text }}>{plan.price}€/mois</span></div>
          </div>
          <button style={{ ...S.btn('primary'), width: '100%', justifyContent: 'center' }} onClick={() => onSuccess({ salonName: salonForm.name, plan: plan.id, email: salonForm.email })}>
            Accéder à mon espace →
          </button>
        </div>
      )}
    </div>
  )
}