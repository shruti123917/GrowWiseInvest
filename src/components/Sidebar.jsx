import { Link, NavLink, useLocation } from 'react-router-dom'

const dashboardItems = [
  { label: 'Overview', href: '#dashboard-overview', icon: 'OV' },
  { label: 'Reports', href: '#dashboard-reports', icon: 'RP' },
]

const analysisItems = [
  { label: 'Financials', href: '#analysis-financials', icon: 'FN' },
  { label: 'Valuation', href: '#analysis-metrics', icon: 'VL' },
  { label: 'Trends', href: '#analysis-charts', icon: 'TR' },
  { label: 'Verdict', href: '#analysis-verdict', icon: 'VD' },
]

function Sidebar() {
  const location = useLocation()
  const isAnalysis = location.pathname === '/analysis'
  const shellItems = isAnalysis ? analysisItems : dashboardItems

  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-white/5 lg:bg-slate-950/85 lg:pt-24 lg:backdrop-blur-xl">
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
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/10 text-[10px] font-bold">
              {item.icon}
            </span>
            {item.label}
          </a>
        ))}

        <NavLink
          to={isAnalysis ? '/' : '/analysis'}
          className="group mt-4 flex items-center gap-3 rounded-r-2xl border-l-4 border-transparent px-5 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 transition hover:bg-white/5 hover:text-slate-300"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 text-[10px] font-bold">
            {isAnalysis ? 'BK' : 'GO'}
          </span>
          {isAnalysis ? 'Back to Dashboard' : 'Open Analyzer'}
        </NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar
