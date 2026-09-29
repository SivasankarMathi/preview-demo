import { deals } from './data/deals';
import { summarize, byStage, monthlyForecast } from './utils/forecast';
import KpiCards from './components/KpiCards';
import PipelineFunnel from './components/PipelineFunnel';
import RevenueForecastChart from './components/RevenueForecastChart';
import DealsTable from './components/DealsTable';
import './App.css';

function App() {
  const summary = summarize(deals);
  const stages = byStage(deals);
  const forecast = monthlyForecast(deals);

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <h1>Sales Pipeline Dashboard</h1>
        <p>Live view of pipeline health and revenue forecast</p>
      </header>

      <KpiCards summary={summary} />

      <div className="dashboard__grid">
        <PipelineFunnel stages={stages} />
        <RevenueForecastChart data={forecast} />
      </div>

      <DealsTable deals={deals} />
    </div>
  );
}

export default App;
