const formatNumber = (value) =>
  new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
  }).format(Number(value) || 0)

const formatMetricValue = (value, suffix = '', fallback = 'N/A') => {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return fallback
  }

  return `${formatNumber(value)}${suffix}`
}

const getLatest = (series) => Number(series[series.length - 1]) || 0

const getCagr = (oldest, latest) => {
  if (oldest <= 0 || latest <= 0) {
    return null
  }

  return ((latest / oldest) ** (1 / 5) - 1) * 100
}

const getMetricStatus = (name, value, industryBenchmarks) => {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return 'poor'
  }

  switch (name) {
    case 'ROE':
      return value > 15 ? 'good' : 'poor'
    case 'ROCE':
      return value > 15 ? 'good' : 'poor'
    case 'Revenue CAGR':
      return value > 10 ? 'good' : 'poor'
    case 'Profit CAGR':
      return value > 10 ? 'good' : 'poor'
    case 'Debt/Equity':
      return value < 1 ? 'good' : 'poor'
    case 'Current Ratio':
      return value > 1 ? 'good' : 'poor'
    case 'P/E':
      return value <= industryBenchmarks.pe ? 'good' : 'moderate'
    case 'EV/EBITDA':
      return value <= industryBenchmarks.evEbitda ? 'good' : 'moderate'
    default:
      return 'moderate'
  }
}

const getVerdict = (score) => {
  if (score >= 6) {
    return { label: 'Strong Buy', tone: 'green' }
  }

  if (score >= 4) {
    return { label: 'Buy', tone: 'blue' }
  }

  if (score >= 2) {
    return { label: 'Hold', tone: 'yellow' }
  }

  return { label: 'Avoid', tone: 'red' }
}

const buildAnalysisText = ({ revenueCagr, profitCagr, roe, debtToEquity, verdict }) => {
  const parts = []

  if (revenueCagr !== null && revenueCagr > 10) {
    parts.push('Strong growth is visible in the topline, with revenue CAGR above the 10% benchmark.')
  } else {
    parts.push('Growth looks muted, with revenue CAGR below the preferred 10% threshold.')
  }

  if (roe !== null && roe > 15) {
    parts.push('Profitability is healthy, supported by return on equity above 15%.')
  } else {
    parts.push('Profitability looks weak because return on equity is below 15%.')
  }

  if (profitCagr === null) {
    parts.push('Profit CAGR is N/A because profit is non-positive in the base or latest year.')
  } else if (profitCagr > 10) {
    parts.push('Earnings growth is also supportive, reinforcing the business quality.')
  } else {
    parts.push('Earnings growth is softer than ideal and should be monitored.')
  }

  if (debtToEquity !== null && debtToEquity >= 1) {
    parts.push('The balance sheet carries high financial risk due to elevated leverage.')
  } else {
    parts.push('Financial risk appears manageable with debt remaining under control.')
  }

  parts.push(`Overall verdict: ${verdict.label}.`)

  return parts.join(' ')
}

export const initialFinancials = {
  revenue: [1240, 1380, 1495, 1710, 1980],
  ebitda: [260, 285, 318, 360, 415],
  netProfit: [145, 162, 188, 219, 268],
  equity: [780, 840, 910, 1005, 1130],
  debt: [210, 220, 245, 255, 240],
  cash: [90, 118, 130, 154, 180],
  assets: [1290, 1375, 1490, 1660, 1835],
  currentAssets: [425, 448, 490, 545, 612],
  currentLiabilities: [280, 298, 315, 341, 370],
  shares: [110, 110, 110, 110, 110],
  price: [425, 452, 510, 568, 620],
}

export const runAnalysis = (financials) => {
  const latestRevenue = getLatest(financials.revenue)
  const latestEbitda = getLatest(financials.ebitda)
  const latestProfit = getLatest(financials.netProfit)
  const latestEquity = getLatest(financials.equity)
  const latestDebt = getLatest(financials.debt)
  const latestCash = getLatest(financials.cash)
  const latestAssets = getLatest(financials.assets)
  const latestCurrentAssets = getLatest(financials.currentAssets)
  const latestCurrentLiabilities = getLatest(financials.currentLiabilities)
  const latestShares = getLatest(financials.shares)
  const latestPrice = getLatest(financials.price)

  const oldestRevenue = Number(financials.revenue[0]) || 0
  const oldestProfit = Number(financials.netProfit[0]) || 0

  const roe = latestEquity > 0 ? (latestProfit / latestEquity) * 100 : null
  const roceBase = latestAssets - latestCurrentLiabilities
  const roce = roceBase > 0 ? (latestEbitda / roceBase) * 100 : null
  const revenueCagr = getCagr(oldestRevenue, latestRevenue)
  const profitCagr = oldestProfit <= 0 || latestProfit <= 0 ? null : getCagr(oldestProfit, latestProfit)
  const fifthYearEps = latestShares > 0 ? latestProfit / latestShares : null
  const pe = fifthYearEps !== null && fifthYearEps > 0 ? latestPrice / fifthYearEps : null
  const enterpriseValue = latestShares * latestPrice + latestDebt - latestCash
  const evEbitda = latestEbitda > 0 ? enterpriseValue / latestEbitda : null
  const debtToEquity = latestEquity > 0 ? latestDebt / latestEquity : null
  const currentRatio = latestCurrentLiabilities > 0 ? latestCurrentAssets / latestCurrentLiabilities : null

  const industryBenchmarks = {
    pe: 22,
    evEbitda: 15,
  }

  const metrics = [
    { name: 'ROE', value: roe, suffix: '%' },
    { name: 'ROCE', value: roce, suffix: '%' },
    { name: 'Revenue CAGR', value: revenueCagr, suffix: '%' },
    { name: 'Profit CAGR', value: profitCagr, suffix: '%' },
    { name: 'P/E', value: pe, suffix: 'x' },
    { name: 'EV/EBITDA', value: evEbitda, suffix: 'x' },
    { name: 'Debt/Equity', value: debtToEquity, suffix: 'x' },
    { name: 'Current Ratio', value: currentRatio, suffix: 'x' },
  ].map((metric) => {
    const status = getMetricStatus(metric.name, metric.value, industryBenchmarks)
    const score = status === 'good' ? 1 : 0

    return {
      ...metric,
      status,
      score,
      displayValue: formatMetricValue(metric.value, metric.suffix),
    }
  })

  const totalScore = metrics.reduce((sum, metric) => sum + metric.score, 0)
  const verdict = getVerdict(totalScore)

  const chartData = financials.revenue.map((_, index) => {
    const revenue = Number(financials.revenue[index]) || 0
    const ebitda = Number(financials.ebitda[index]) || 0

    return {
      year: `Y${index + 1}`,
      revenue,
      profit: Number(financials.netProfit[index]) || 0,
      margin: revenue > 0 ? Number(((ebitda / revenue) * 100).toFixed(1)) : 0,
      debt: Number(financials.debt[index]) || 0,
      equity: Number(financials.equity[index]) || 0,
    }
  })

  return {
    score: totalScore,
    verdict,
    metrics,
    chartData,
    summary: {
      headline: buildAnalysisText({
        revenueCagr,
        profitCagr,
        roe,
        debtToEquity,
        verdict,
      }),
      growth:
        revenueCagr !== null
          ? `Revenue CAGR stands at ${formatMetricValue(revenueCagr, '%')}.`
          : 'Revenue CAGR is unavailable because the oldest or latest revenue value is invalid.',
      profitability:
        profitCagr !== null
          ? `Profit CAGR is ${formatMetricValue(profitCagr, '%')} and ROE is ${formatMetricValue(roe, '%')}.`
          : `Profit CAGR is N/A and ROE is ${formatMetricValue(roe, '%')}.`,
      debt: `Debt/Equity is ${formatMetricValue(debtToEquity, 'x')} and Current Ratio is ${formatMetricValue(
        currentRatio,
        'x',
      )}.`,
    },
  }
}

export const validateFinancials = (financials) => {
  const hasInvalidSeries = Object.values(financials).some((series) =>
    series.some((value) => value === '' || Number(value) < 0),
  )

  if (hasInvalidSeries) {
    return 'Please enter valid non-negative values for all 5 years before running analysis.'
  }

  return ''
}
