export const COLORS = {
  navy:       '#0f172a',
  navyLight:  '#1e293b',
  gold:       '#c9a96e',
  goldLight:  '#e8d5b7',
  cream:      '#faf7f2',
  white:      '#ffffff',
  border:     '#e2ddd6',
  muted:      '#94a3b8',
  text:       '#1e293b',
  success:    '#16a34a',
  successBg:  '#dcfce7',
  warning:    '#d97706',
  warningBg:  '#fef3c7',
  danger:     '#dc2626',
  dangerBg:   '#fee2e2',
}

export const S = {
  // layout
  app: {
    fontFamily: "'DM Sans', sans-serif",
    background: COLORS.cream,
    minHeight: '100vh',
    color: COLORS.text,
  },
  shell: { display: 'flex', minHeight: '100vh' },

  // sidebar
  sidebar: {
    width: 228,
    background: COLORS.navy,
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
  },
  sidebarLogo: {
    padding: '28px 24px 20px',
    borderBottom: '1px solid rgba(255,255,255,0.07)',
  },
  logoText: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 24,
    fontWeight: 600,
    color: '#fff',
    letterSpacing: 1,
  },
  logoPlan: {
    fontSize: 10,
    color: COLORS.gold,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginTop: 2,
  },
  navSection: { padding: '16px 0' },
  navLabel: {
    fontSize: 10,
    fontWeight: 500,
    color: 'rgba(255,255,255,0.28)',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    padding: '0 20px',
    marginBottom: 4,
  },
  navItem: (active) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '9px 20px',
    cursor: 'pointer',
    color: active ? '#fff' : 'rgba(255,255,255,0.55)',
    fontSize: 13,
    fontWeight: active ? 500 : 400,
    borderLeft: `3px solid ${active ? COLORS.gold : 'transparent'}`,
    background: active ? 'rgba(255,255,255,0.07)' : 'transparent',
    transition: 'all 0.15s',
    userSelect: 'none',
  }),
  sidebarBottom: {
    marginTop: 'auto',
    padding: '16px 20px',
    borderTop: '1px solid rgba(255,255,255,0.07)',
  },
  salonAvatar: {
    width: 32, height: 32, borderRadius: '50%',
    background: COLORS.gold,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 11, fontWeight: 600, color: COLORS.navy, flexShrink: 0,
  },

  // main
  main: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  topbar: {
    height: 58,
    background: COLORS.white,
    borderBottom: `1px solid ${COLORS.border}`,
    padding: '0 28px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
  },
  content: { flex: 1, padding: 28, overflowY: 'auto' },

  // card
  card: {
    background: COLORS.white,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 12,
    padding: '20px 24px',
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: 500,
    color: COLORS.text,
    marginBottom: 16,
    paddingBottom: 12,
    borderBottom: `1px solid ${COLORS.border}`,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },

  // buttons
  btn: (variant = 'outline') => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 16px',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'inherit',
    border: 'none',
    transition: 'opacity 0.15s',
    ...(variant === 'primary'
      ? { background: COLORS.navy, color: '#fff' }
      : variant === 'gold'
      ? { background: COLORS.gold, color: COLORS.navy }
      : { background: COLORS.white, color: COLORS.text, border: `1px solid ${COLORS.border}` }),
  }),

  // form
  label: {
    display: 'block',
    fontSize: 11,
    fontWeight: 500,
    color: COLORS.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 5,
  },
  input: {
    width: '100%',
    padding: '9px 12px',
    border: `1px solid ${COLORS.border}`,
    borderRadius: 8,
    fontSize: 13,
    fontFamily: 'inherit',
    color: COLORS.text,
    background: COLORS.white,
    outline: 'none',
    boxSizing: 'border-box',
  },
  select: {
    width: '100%',
    padding: '9px 12px',
    border: `1px solid ${COLORS.border}`,
    borderRadius: 8,
    fontSize: 13,
    fontFamily: 'inherit',
    color: COLORS.text,
    background: COLORS.white,
    outline: 'none',
    boxSizing: 'border-box',
  },

  // badge
  badge: (type) => {
    const map = {
      'Signé':      { bg: '#dcfce7', color: '#16a34a' },
      'En attente': { bg: '#fef3c7', color: '#d97706' },
      'Expiré':     { bg: '#fee2e2', color: '#dc2626' },
    }
    const c = map[type] || { bg: '#f1f5f9', color: COLORS.muted }
    return {
      display: 'inline-flex', alignItems: 'center',
      padding: '3px 9px', borderRadius: 20,
      fontSize: 11, fontWeight: 500,
      background: c.bg, color: c.color,
    }
  },

  // stat
  statCard: {
    background: COLORS.white,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 12,
    padding: '16px 20px',
  },
  statLabel: { fontSize: 11, fontWeight: 500, color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 },
  statValue: { fontSize: 26, fontWeight: 500, color: COLORS.text },
  statSub:   { fontSize: 11, color: COLORS.muted, marginTop: 3 },
}
