import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import InputForm from '../components/InputForm'
import ScoreCard from '../components/ScoreCard'
import MetricCard from '../components/MetricCard'
import ChartsSection from '../components/ChartsSection'
import AnalysisBox from '../components/AnalysisBox'
import { initialFinancials, runAnalysis, validateFinancials } from '../utils/analysis'

function EmptyState() {
  return (
    <div className="glass-panel flex min-h-[420px] flex-col items-center justify-center p-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-emerald-400/20 bg-emerald-400/10 text-2xl font-semibold text-emerald-300">
        GI
      </div>
      <h2 className="mt-6 text-2xl font-semibold tracking-tight text-white">Waiting for analysis</h2>
      <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
        Enter 5 years of core financial data and run the model to unlock ratios, charts, and a clean investment verdict.
      </p>
    </div>
  )
}

function Analysis() {
  const [financials, setFinancials] = useState(initialFinancials)
  const [analysis, setAnalysis] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSeriesChange = (seriesName, index, value) => {
    setFinancials((current) => ({
      ...current,
      [seriesName]: current[seriesName].map((entry, entryIndex) => (entryIndex === index ? value : entry)),
    }))
  }

  const handleAnalyze = () => {
    const validationMessage = validateFinancials(financials)

    if (validationMessage) {
      setError(validationMessage)
      setAnalysis(null)
      return
    }

    setError('')
    setIsLoading(true)

    window.setTimeout(() => {
      setAnalysis(runAnalysis(financials))
      setIsLoading(false)
    }, 1400)
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Fundamental Terminal</h1>
        <p className="mt-4 text-lg text-slate-400">
          Input historical data to generate an institutional-grade investment thesis.
        </p>
      </header>

      <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
        <div id="analysis-financials" className="xl:sticky xl:top-28 xl:self-start">
          <InputForm
            financials={financials}
            onSeriesChange={handleSeriesChange}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
            error={error}
          />
        </div>

        <div className="space-y-5">
          <AnimatePresence mode="wait">
            {!analysis && !isLoading ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <EmptyState />
              </motion.div>
            ) : null}

            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-panel flex min-h-[420px] flex-col justify-center p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-400/15 border-t-emerald-300" />
                  <div>
                    <p className="text-lg font-semibold text-white">Crunching the numbers</p>
                    <p className="mt-1 text-sm text-slate-400">
                      Applying frontend calculations, score rules, and the final investment verdict.
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid gap-3">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="h-20 animate-pulse rounded-3xl border border-white/5 bg-white/5" />
                  ))}
                </div>
              </motion.div>
            ) : null}

            {analysis ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <ScoreCard score={analysis.score} verdict={analysis.verdict} />

                <section id="analysis-metrics" className="space-y-4">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.26em] text-emerald-300/70">Key Ratios</p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">Metric snapshot</h2>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    {analysis.metrics.map((metric) => (
                      <MetricCard key={metric.name} metric={metric} />
                    ))}
                  </div>
                </section>

                <div id="analysis-charts">
                  <ChartsSection data={analysis.chartData} />
                </div>
                <div id="analysis-verdict">
                  <AnalysisBox summary={analysis.summary} />
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default Analysis
