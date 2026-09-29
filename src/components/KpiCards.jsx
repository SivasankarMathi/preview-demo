const fmt = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export default function KpiCards({ summary }) {
  const cards = [
    { label: 'Total Pipeline', value: fmt(summary.totalPipeline), tone: 'default' },
    { label: 'Weighted Forecast', value: fmt(summary.weightedPipeline), tone: 'accent' },
    { label: 'Closed Won', value: fmt(summary.closedWon), tone: 'success' },
    { label: 'Open Deals', value: summary.openDeals, tone: 'default' },
  ];

  return (
    <div className="kpi-grid">
      {cards.map((c) => (
        <div key={c.label} className={`kpi-card kpi-card--${c.tone}`}>
          <span className="kpi-card__label">{c.label}</span>
          <span className="kpi-card__value">{c.value}</span>
        </div>
      ))}
    </div>
  );
}
