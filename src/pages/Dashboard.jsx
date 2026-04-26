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
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-300">
              Investment Dashboard
            </p>
            <h2 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Institutional-Grade Analysis
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              Review your quantitative stock reports and AI-driven market insights for your current watchlists.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/analysis"
                className="inline-flex items-center rounded-2xl bg-emerald-400 px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Analyze New Stock
              </Link>
              <button
                type="button"
                className="inline-flex items-center rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Export Sample Report
              </button>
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

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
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

          <article className="flex min-h-[258px] cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-700 bg-slate-900/20 p-6 text-center transition hover:border-emerald-400/40 hover:bg-emerald-500/5">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 text-4xl text-slate-500">+</div>
            <p className="mt-6 text-xl font-medium text-slate-300">Generate New Report</p>
          </article>
        </div>
      </section>

      <section id="dashboard-market" className="space-y-6 pt-4">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Market Fundamentals</h2>
        <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
          <article className="glass-panel grid gap-6 p-8 md:grid-cols-[180px_1fr]">
            <div className="overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 to-slate-800">
              <div className="h-full min-h-[260px] bg-[linear-gradient(180deg,rgba(15,23,42,0.7),rgba(15,23,42,0.95)),radial-gradient(circle_at_20%_20%,rgba(34,197,94,0.12),transparent_30%),repeating-linear-gradient(0deg,transparent,transparent_24px,rgba(148,163,184,0.04)_24px,rgba(148,163,184,0.04)_25px),repeating-linear-gradient(90deg,transparent,transparent_24px,rgba(148,163,184,0.04)_24px,rgba(148,163,184,0.04)_25px)]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">Weekly Summary</p>
              <h3 className="mt-3 text-3xl font-semibold text-white">Tech Sector Outperforms</h3>
              <p className="mt-5 max-w-xl text-lg leading-9 text-slate-300">
                Yield curves remain inverted as institutional capital shifts towards high-growth AI infrastructure. Our
                models suggest a continued momentum in semiconductor fabrication plants.
              </p>
              <button type="button" className="mt-8 text-lg font-medium text-emerald-300 transition hover:text-emerald-200">
                Read Sector Brief ↗
              </button>
            </div>
          </article>

          <article className="glass-panel p-8">
            <h3 className="text-3xl font-semibold text-white">Upcoming Earnings</h3>
            <div className="mt-8 space-y-4">
              {[
                ['META', 'Meta Platforms', 'Oct 25', 'After Hours'],
                ['AMZN', 'Amazon.com Inc.', 'Oct 26', 'After Hours'],
                ['V', 'Visa Inc.', 'Oct 24', 'Pre-Market'],
              ].map(([ticker, company, date, time]) => (
                <div key={ticker} className="flex items-center justify-between border-b border-white/5 py-4 last:border-b-0">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-700 font-semibold text-white">
                      {ticker[0]}
                    </div>
                    <div>
                      <p className="text-lg font-medium text-white">{ticker}</p>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm text-slate-300">{date}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{time}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
