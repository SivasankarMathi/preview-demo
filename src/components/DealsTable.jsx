import { STAGES } from '../data/deals';

const fmt = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

const stageMap = Object.fromEntries(STAGES.map((s) => [s.id, s]));

export default function DealsTable({ deals }) {
  const sorted = [...deals].sort((a, b) => a.closeDate.localeCompare(b.closeDate));

  return (
    <div className="panel">
      <h2 className="panel__title">Open &amp; Closed Deals</h2>
      <div className="table-wrap">
        <table className="deals-table">
          <thead>
            <tr>
              <th>Deal</th>
              <th>Owner</th>
              <th>Stage</th>
              <th>Value</th>
              <th>Close Date</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((d) => {
              const stage = stageMap[d.stage];
              return (
                <tr key={d.id}>
                  <td>{d.name}</td>
                  <td>{d.owner}</td>
                  <td>
                    <span className="stage-badge" style={{ backgroundColor: stage.color }}>
                      {stage.label}
                    </span>
                  </td>
                  <td>{fmt(d.value)}</td>
                  <td>{d.closeDate}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
