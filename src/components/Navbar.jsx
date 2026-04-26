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
          </nav>
        </div>

        <Link
          to="/analysis"
          className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
        >
          Analyze Stock
        </Link>
      </div>
    </header>
  )
}

export default Navbar
