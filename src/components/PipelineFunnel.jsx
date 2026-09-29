import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

const fmt = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export default function PipelineFunnel({ stages }) {
  return (
    <div className="panel">
      <h2 className="panel__title">Pipeline by Stage</h2>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={stages} layout="vertical" margin={{ left: 20, right: 20, top: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" tickFormatter={fmt} />
          <YAxis type="category" dataKey="label" width={110} />
          <Tooltip formatter={(v) => fmt(v)} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]}>
            {stages.map((s) => (
              <Cell key={s.id} fill={s.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
