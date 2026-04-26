import { motion } from 'framer-motion'

const yearLabels = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5']

const fieldGroups = [
  { key: 'revenue', label: 'Revenue' },
  { key: 'ebitda', label: 'EBITDA' },
  { key: 'netProfit', label: 'Net Profit' },
  { key: 'equity', label: 'Equity' },
  { key: 'debt', label: 'Debt' },
  { key: 'cash', label: 'Cash' },
  { key: 'assets', label: 'Assets' },
  { key: 'currentAssets', label: 'Current Assets' },
  { key: 'currentLiabilities', label: 'Current Liabilities' },
  { key: 'shares', label: 'Shares' },
  { key: 'price', label: 'Price' },
]

function InputForm({ financials, onSeriesChange, onAnalyze, isLoading, error }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-5 sm:p-6"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.26em] text-emerald-300/80">Financial Input</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">Build your stock case</h2>
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs uppercase tracking-[0.2em] text-slate-300">
          5-Year Series
        </div>
      </div>

      <div className="space-y-5">
        {fieldGroups.map((field) => (
          <div key={field.key} className="rounded-3xl border border-white/5 bg-slate-900/35 p-4">
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-semibold text-white">{field.label}</label>
              <span className="text-xs text-slate-500">Enter 5-year history</span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
              {yearLabels.map((year, index) => (
                <label key={year} className="space-y-2">
                  <span className="block text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                    {year}
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={financials[field.key][index]}
                    onChange={(event) => onSeriesChange(field.key, index, event.target.value)}
                    className="field-shell w-full"
                    placeholder="0"
                  />
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {error ? (
          <div className="rounded-2xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        ) : null}

        <button
          type="button"
          onClick={onAnalyze}
          disabled={isLoading}
          className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-emerald-400 px-5 py-4 text-lg font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:bg-emerald-400/70"
        >
          <span>{isLoading ? 'Analyzing fundamentals...' : 'Run Institutional Analysis'}</span>
          <span
            className={[
              'inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-950/10 transition',
              isLoading ? 'animate-spin border-2 border-slate-950/20 border-t-slate-950' : 'group-hover:translate-x-1',
            ].join(' ')}
          >
            {!isLoading ? '>' : ''}
          </span>
        </button>
      </div>
    </motion.section>
  )
}

export default InputForm
