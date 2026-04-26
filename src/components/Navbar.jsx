import { NavLink, Link } from 'react-router-dom'

const linkClasses = ({ isActive }) =>
  [
    'border-b-2 px-1 py-5 text-sm font-medium transition',
    isActive ? 'border-emerald-400 text-emerald-300' : 'border-transparent text-slate-400 hover:text-white',
  ].join(' ')

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-10">
          <Link to="/" className="py-4 text-3xl font-semibold tracking-tight text-white">
            Growise Invest
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <NavLink to="/" className={linkClasses}>
              Dashboard
            </NavLink>
            <NavLink to="/analysis" className={linkClasses}>
              Market Analysis
            </NavLink>
            <span className="border-b-2 border-transparent px-1 py-5 text-sm text-slate-400">Portfolio</span>
            <span className="border-b-2 border-transparent px-1 py-5 text-sm text-slate-400">Watchlist</span>
            <span className="border-b-2 border-transparent px-1 py-5 text-sm text-slate-400">Reports</span>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/analysis"
            className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Analyze Stock
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-2xl text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              🔔
            </button>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-2xl text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              ◉
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
