import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

const fmt = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export default function RevenueForecastChart({ data }) {
  const cumulative = data.reduce((acc, row, i) => {
    const prev = acc[i - 1]?.cumulative ?? 0;
    acc.push({ ...row, cumulative: prev + row.actual + row.forecast });
    return acc;
  }, []);

  return (
    <div className="panel">
      <h2 className="panel__title">Revenue Forecast</h2>
      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart data={cumulative} margin={{ left: 10, right: 20, top: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={fmt} />
          <Tooltip formatter={(v) => fmt(v)} />
          <Legend />
          <Bar dataKey="actual" name="Closed Revenue" stackId="rev" fill="#22c55e" radius={[4, 4, 0, 0]} />
          <Bar dataKey="forecast" name="Forecasted Revenue" stackId="rev" fill="#818cf8" radius={[4, 4, 0, 0]} />
          <Line
            type="monotone"
            dataKey="cumulative"
            name="Cumulative Revenue"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
