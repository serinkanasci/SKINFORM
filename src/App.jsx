import { useState } from 'react'
import { S } from './styles/theme.js'
import { COLORS } from './styles/theme.js'
import { INITIAL_CLIENTS, INITIAL_TEAM, TEMPLATES, MEMBER_COLORS, PAGE_TITLES } from './data/index.js'

import Login            from './components/Login.jsx'
import Sidebar          from './components/Sidebar.jsx'
import Modal            from './components/Modal.jsx'
import Dashboard        from './components/Dashboard.jsx'
import Clients          from './components/Clients.jsx'
import Formulaires      from './components/Formulaires.jsx'
import NouveauFormulaire from './components/NouveauFormulaire.jsx'
import Equipe           from './components/Equipe.jsx'
import Parametres       from './components/Parametres.jsx'
import ClientForm       from './components/ClientForm.jsx'

export default function App() {
  const [auth, setAuth]               = useState(false)
  const [page, setPage]               = useState('dashboard')
  const [clients, setClients]         = useState(INITIAL_CLIENTS)
  const [team, setTeam]               = useState(INITIAL_TEAM)

  // modals
  const [linkModal, setLinkModal]         = useState(null)  // row data
  const [addMemberModal, setAddMemberModal] = useState(false)
  const [sendModal, setSendModal]         = useState(null)  // sent form data
  const [clientFormView, setClientFormView] = useState(null) // { template, client }

  // new member form state
  const [newMember, setNewMember] = useState({ name: '', email: '', role: '' })
  const setNM = (key) => (e) => setNewMember((m) => ({ ...m, [key]: e.target.value }))

  const addMember = () => {
    if (!newMember.name.trim()) return
    setTeam((t) => [
      ...t,
      {
        id: Date.now(),
        initials: newMember.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(),
        name:  newMember.name,
        role:  newMember.role,
        forms: 0,
        color: MEMBER_COLORS[team.length % MEMBER_COLORS.length],
      },
    ])
    setNewMember({ name: '', email: '', role: '' })
    setAddMemberModal(false)
  }

  const handleSendForm = (form) => {
    if (!form.nom || !form.email) {
      alert('Veuillez renseigner le nom et l\'email du client.')
      return
    }
    const newEntry = {
      id:        Date.now(),
      name:      form.nom,
      email:     form.email,
      praticien: form.praticien,
      template:  TEMPLATES.find((t) => t.id === form.template)?.name || form.template,
      date:      new Date().toLocaleDateString('fr-FR'),
      status:    'En attente',
    }
    setClients((c) => [newEntry, ...c])
    setSendModal(newEntry)
  }

  const openClientView = (template, client) => {
    setLinkModal(null)
    setSendModal(null)
    setClientFormView({ template, client })
  }

  // ── CLIENT FORM (public-facing view) ────────────────────────────────────────
  if (clientFormView) {
    return (
      <ClientForm
        salonName="Institut Pure"
        template={clientFormView.template}
        clientName={clientFormView.client}
        onBack={() => setClientFormView(null)}
      />
    )
  }

  // ── LOGIN ────────────────────────────────────────────────────────────────────
  if (!auth) {
    return <Login onLogin={() => setAuth(true)} />
  }

  // ── APP SHELL ────────────────────────────────────────────────────────────────
  return (
    <div style={S.app}>
      <div style={S.shell}>

        <Sidebar
          active={page}
          onNav={setPage}
          onLogout={() => setAuth(false)}
          salonName="Institut Pure"
          plan="Plan Pro"
          price="19,99€"
        />

        <div style={S.main}>
          {/* Topbar */}
          <div style={S.topbar}>
            <div style={{ fontSize: 15, fontWeight: 500 }}>{PAGE_TITLES[page]}</div>
            {page !== 'nouveau' && (
              <button style={S.btn('primary')} onClick={() => setPage('nouveau')}>
                ＋ Nouveau formulaire
              </button>
            )}
          </div>

          {/* Page content */}
          <div style={S.content}>
            {page === 'dashboard'   && <Dashboard   clients={clients} onNav={setPage} onLink={setLinkModal} />}
            {page === 'clients'     && <Clients     clients={clients} onLink={setLinkModal} />}
            {page === 'formulaires' && <Formulaires clients={clients} onLink={setLinkModal} />}
            {page === 'nouveau'     && <NouveauFormulaire team={team} onSend={handleSendForm} />}
            {page === 'equipe'      && <Equipe      team={team} onAdd={() => setAddMemberModal(true)} />}
            {page === 'parametres'  && <Parametres />}
          </div>
        </div>
      </div>

      {/* ── MODAL: lien existant ── */}
      {linkModal && (
        <Modal title={`Lien — ${linkModal.name}`} onClose={() => setLinkModal(null)}>
          <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 10 }}>
            Lien de signature actif pour ce formulaire.
          </div>
          <div style={{ background: COLORS.cream, borderRadius: 7, padding: '10px 12px', fontFamily: 'monospace', fontSize: 11, wordBreak: 'break-all', color: COLORS.muted, marginBottom: 12 }}>
            https://skinform.fr/sign/a7f3c9e2b1d4
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ ...S.btn('outline'), flex: 1, justifyContent: 'center' }} onClick={() => navigator.clipboard?.writeText('https://skinform.fr/sign/a7f3c9e2b1d4')}>
              📋 Copier
            </button>
            <button style={{ ...S.btn('primary'), flex: 1, justifyContent: 'center' }} onClick={() => openClientView(linkModal.template, linkModal.name)}>
              👁 Vue cliente
            </button>
          </div>
        </Modal>
      )}

      {/* ── MODAL: formulaire envoyé ── */}
      {sendModal && (
        <Modal title="Lien envoyé ✓" onClose={() => setSendModal(null)}>
          <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 10 }}>
            Le lien de signature a été envoyé à <strong>{sendModal.email}</strong>.
          </div>
          <div style={{ background: COLORS.cream, borderRadius: 7, padding: '10px 12px', fontFamily: 'monospace', fontSize: 11, wordBreak: 'break-all', color: COLORS.muted, marginBottom: 12 }}>
            https://skinform.fr/sign/a7f3c9e2b1d4
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ ...S.btn('outline'), flex: 1, justifyContent: 'center' }} onClick={() => navigator.clipboard?.writeText('https://skinform.fr/sign/a7f3c9e2b1d4')}>
              📋 Copier
            </button>
            <button style={{ ...S.btn('primary'), flex: 1, justifyContent: 'center' }} onClick={() => openClientView(sendModal.template, sendModal.name)}>
              👁 Vue cliente
            </button>
          </div>
        </Modal>
      )}

      {/* ── MODAL: ajouter un membre ── */}
      {addMemberModal && (
        <Modal title="Ajouter un membre" onClose={() => setAddMemberModal(false)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label style={S.label}>Prénom & Nom</label>
              <input style={S.input} placeholder="Julie Moreau" value={newMember.name} onChange={setNM('name')} />
            </div>
            <div>
              <label style={S.label}>Email professionnel</label>
              <input style={S.input} placeholder="julie@institutpure.fr" value={newMember.email} onChange={setNM('email')} />
            </div>
            <div>
              <label style={S.label}>Rôle / Spécialité</label>
              <input style={S.input} placeholder="Praticienne laser" value={newMember.role} onChange={setNM('role')} />
            </div>
            <button style={{ ...S.btn('primary'), justifyContent: 'center' }} onClick={addMember}>
              ✓ Créer le compte
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
