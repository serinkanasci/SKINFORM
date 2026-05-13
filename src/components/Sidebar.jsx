import { COLORS, S } from '../styles/theme.js'
import { NAV_ITEMS } from '../data/index.js'

export default function Sidebar({ active, onNav, onLogout, salonName, plan, price }) {
  const sections = ['Principal', 'Salon']
  const initials = salonName
    ? salonName.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
    : 'SK'

  return (
    <aside style={S.sidebar}>
      <div style={S.sidebarLogo}>
        <div style={S.logoText}>Skinform</div>
        <div style={S.logoPlan}>{plan || 'Plan Pro'}</div>
      </div>

      {sections.map((sec) => (
        <div key={sec} style={S.navSection}>
          <div style={S.navLabel}>{sec}</div>
          {NAV_ITEMS.filter((n) => n.section === sec).map((n) => (
            <div
              key={n.id}
              style={S.navItem(active === n.id)}
              onClick={() => onNav(n.id)}
            >
              <span style={{ fontSize: 15 }}>{n.icon}</span>
              {n.label}
            </div>
          ))}
        </div>
      ))}

      <div style={S.sidebarBottom}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={S.salonAvatar}>{initials}</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 500, color: '#fff' }}>{salonName || 'Mon salon'}</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>{price || '19,99€'}/mois</div>
          </div>
        </div>
        <button
          onClick={onLogout}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: 'rgba(255,255,255,0.35)', fontFamily: 'inherit', padding: 0 }}
        >← Déconnexion</button>
      </div>
    </aside>
  )
}
