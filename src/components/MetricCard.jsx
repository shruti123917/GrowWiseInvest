const statusMap = {
  good: {
    icon: '✅',
    label: 'Good',
    classes: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-200',
  },
  moderate: {
    icon: '⚠️',
    label: 'Moderate',
    classes: 'border-amber-400/20 bg-amber-400/10 text-amber-100',
  },
  poor: {
    icon: '❌',
    label: 'Poor',
    classes: 'border-rose-400/20 bg-rose-400/10 text-rose-200',
  },
}

function MetricCard({ metric }) {
  const status = statusMap[metric.status]

  return (
    <div className="glass-panel panel-hover p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">{metric.name}</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">{metric.displayValue}</h3>
        </div>
        <div className={`rounded-full border px-3 py-1 text-xs font-medium ${status.classes}`}>
          {status.icon}
        </div>
      </div>
    </div>
  )
}

export default MetricCard
