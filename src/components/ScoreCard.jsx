import { motion } from 'framer-motion'

const toneStyles = {
  green: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200',
  blue: 'border-sky-400/30 bg-sky-400/10 text-sky-200',
  yellow: 'border-amber-400/30 bg-amber-400/10 text-amber-100',
  red: 'border-rose-400/30 bg-rose-400/10 text-rose-200',
}

function ScoreCard({ score, verdict }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35 }}
      className="glass-panel overflow-hidden p-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.18),transparent_35%)]" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.26em] text-slate-400">Quality Score</p>
          <div className="mt-4 flex items-end gap-3">
            <span className="text-5xl font-semibold tracking-tight text-white">{score}</span>
            <span className="pb-1 text-lg text-slate-400">/ 8</span>
          </div>
          <p className="mt-3 max-w-lg text-base text-emerald-300">
            Binary scoring across profitability, growth, valuation, and balance-sheet strength.
          </p>
        </div>

        <div className="space-y-4 text-right">
          <div className={`inline-flex rounded-full border px-5 py-3 text-2xl font-semibold ${toneStyles[verdict.tone]}`}>
            {verdict.label}
          </div>
          <div className="flex justify-end gap-2">
            {Array.from({ length: 8 }).map((_, index) => (
              <span
                key={index}
                className={[
                  'h-3 w-3 rounded-full',
                  index < Math.round(Number(score)) ? 'bg-emerald-400' : 'bg-slate-700',
                ].join(' ')}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ScoreCard
