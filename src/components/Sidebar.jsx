import { Link, NavLink, useLocation } from 'react-router-dom'

const dashboardItems = [
  { label: 'Overview', href: '#dashboard-overview', icon: '◎' },
  { label: 'Reports', href: '#dashboard-reports', icon: '▣' },
  { label: 'Market', href: '#dashboard-market', icon: '△' },
]

const analysisItems = [
  { label: 'Financials', href: '#analysis-financials', icon: '◫' },
  { label: 'Valuation', href: '#analysis-metrics', icon: '△' },
  { label: 'Trends', href: '#analysis-charts', icon: '≈' },
  { label: 'Verdict', href: '#analysis-verdict', icon: '◉' },
]

function Sidebar() {
  const location = useLocation()
  const isAnalysis = location.pathname === '/analysis'
  const shellItems = isAnalysis ? analysisItems : dashboardItems

  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-white/5 lg:bg-slate-950/85 lg:pt-20 lg:backdrop-blur-xl">
      <div className="px-6">
        <Link to="/" className="text-3xl font-semibold tracking-tight text-white">
          Growise
        </Link>
        <p className="mt-1 font-mono text-xs uppercase tracking-[0.28em] text-slate-500">Terminal v1.0</p>
      </div>

      <nav className="mt-10 space-y-1 px-3">
        <div className="px-5 pb-2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
          {isAnalysis ? 'Analysis' : 'Dashboard'}
        </div>

        {shellItems.map((item) => (
          <a
            key={`${item.label}-${item.href}`}
            href={item.href}
            className="group flex items-center gap-3 rounded-r-2xl border-l-4 border-emerald-400 bg-emerald-500/10 px-5 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300 transition hover:bg-emerald-500/15"
          >
            <span className="text-lg transition group-hover:translate-x-0.5">{item.icon}</span>
            {item.label}
          </a>
        ))}

        <NavLink
          to={isAnalysis ? '/' : '/analysis'}
          className="group mt-4 flex items-center gap-3 rounded-r-2xl border-l-4 border-transparent px-5 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 transition hover:bg-white/5 hover:text-slate-300"
        >
          <span className="text-lg transition group-hover:translate-x-0.5">{isAnalysis ? '←' : '→'}</span>
          {isAnalysis ? 'Back to Dashboard' : 'Open Analyzer'}
        </NavLink>
      </nav>

      <div className="mt-auto px-4 pb-6">
        <div className="rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 p-5 shadow-soft">
          <p className="text-center text-lg font-semibold text-white">Premium Access</p>
          <button
            type="button"
            className="mt-4 w-full rounded-2xl bg-emerald-400/20 px-4 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200 transition hover:bg-emerald-400/30"
          >
            Upgrade Now
          </button>
        </div>

        <div className="mt-6 border-t border-white/5 pt-4 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
          <div className="rounded-2xl px-4 py-3 transition hover:bg-white/5 hover:text-slate-300">Settings</div>
          <div className="rounded-2xl px-4 py-3 transition hover:bg-white/5 hover:text-slate-300">Support</div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
