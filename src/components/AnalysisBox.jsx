function AnalysisBox({ summary }) {
  return (
    <section className="glass-panel border-l-4 border-l-emerald-400 p-6">
      <div className="mb-5">
        <p className="text-sm font-medium uppercase tracking-[0.26em] text-slate-400">Final Analysis</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">Analyst Summary</h2>
      </div>

      <div className="space-y-4 text-sm leading-7 text-slate-300">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-white">
            Dynamic Verdict
          </span>
          <p>{summary.headline}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            Growth Summary
          </span>
          <p>{summary.growth}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
            Profitability Summary
          </span>
          <p>{summary.profitability}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
            Debt Risk
          </span>
          <p>{summary.debt}</p>
        </div>
      </div>
    </section>
  )
}

export default AnalysisBox
