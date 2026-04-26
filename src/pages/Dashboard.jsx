import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { dashboardHighlights, previousReports } from '../data/mockReports'

const verdictStyles = {
  'Strong Buy': 'bg-emerald-400/10 text-emerald-200 border-emerald-400/25',
  Buy: 'bg-sky-400/10 text-sky-200 border-sky-400/25',
  Hold: 'bg-amber-400/10 text-amber-100 border-amber-400/25',
  Avoid: 'bg-rose-400/10 text-rose-200 border-rose-400/25',
}

function Dashboard() {
  return (
    <div className="space-y-10">
      <motion.section
        id="dashboard-overview"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-[2rem]"
      >
        <div className="grid gap-8 lg:grid-cols-[1.45fr_0.85fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-300">Investment Dashboard</p>
            <h2 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Institutional-Grade Analysis
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              Review your quantitative stock reports and quickly jump into a new stock analysis.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/analysis"
                className="inline-flex items-center rounded-2xl bg-emerald-400 px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Analyze New Stock
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {dashboardHighlights.map((item) => (
              <div key={item.label} className="glass-panel p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{item.label}</p>
                <p className="mt-4 text-4xl font-semibold tracking-tight text-white">{item.value}</p>
                <div className="mt-6 flex h-9 items-end gap-1">
                  <span className="w-full rounded-sm bg-emerald-500/20" style={{ height: '42%' }} />
                  <span className="w-full rounded-sm bg-emerald-500/20" style={{ height: '58%' }} />
                  <span className="w-full rounded-sm bg-emerald-500/25" style={{ height: '51%' }} />
                  <span className="w-full rounded-sm bg-emerald-500/30" style={{ height: '76%' }} />
                  <span className="w-full rounded-sm bg-emerald-400" style={{ height: '100%' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <section id="dashboard-reports" className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.26em] text-slate-400">Previous Reports</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">Recent stock research</h2>
          </div>
          <Link to="/analysis" className="text-sm font-medium text-emerald-300 transition hover:text-emerald-200">
            Create new analysis
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {previousReports.map((report, index) => (
            <motion.article
              key={report.ticker}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="glass-panel panel-hover p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-400">{report.ticker}</p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{report.company}</h3>
                </div>
                <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${verdictStyles[report.verdict]}`}>
                  {report.verdict}
                </span>
              </div>

              <div className="mt-8 flex items-end justify-between">
                <div>
                  <p className="text-sm text-slate-400">Score</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{report.score}</p>
                </div>
                <p className="text-sm text-slate-500">Updated {report.updated}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Dashboard
