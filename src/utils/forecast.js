import { STAGES } from '../data/deals';

const stageMap = Object.fromEntries(STAGES.map((s) => [s.id, s]));

export function weightedValue(deal) {
  const stage = stageMap[deal.stage];
  return deal.value * (stage ? stage.probability : 0);
}

export function summarize(deals) {
  const totalPipeline = deals.reduce((sum, d) => sum + d.value, 0);
  const weightedPipeline = deals.reduce((sum, d) => sum + weightedValue(d), 0);
  const closedWon = deals
    .filter((d) => d.stage === 'closed_won')
    .reduce((sum, d) => sum + d.value, 0);
  const openDeals = deals.filter((d) => d.stage !== 'closed_won').length;
  return { totalPipeline, weightedPipeline, closedWon, openDeals };
}

export function byStage(deals) {
  return STAGES.map((stage) => {
    const stageDeals = deals.filter((d) => d.stage === stage.id);
    return {
      ...stage,
      count: stageDeals.length,
      value: stageDeals.reduce((sum, d) => sum + d.value, 0),
      weighted: stageDeals.reduce((sum, d) => sum + weightedValue(d), 0),
    };
  });
}

// Simple monthly revenue forecast: closed-won deals as actuals,
// open deals distributed into their close-date month weighted by stage probability.
export function monthlyForecast(deals) {
  const months = {};
  const monthKey = (dateStr) => dateStr.slice(0, 7); // YYYY-MM

  deals.forEach((deal) => {
    const key = monthKey(deal.closeDate);
    if (!months[key]) months[key] = { month: key, actual: 0, forecast: 0 };
    if (deal.stage === 'closed_won') {
      months[key].actual += deal.value;
    } else {
      months[key].forecast += weightedValue(deal);
    }
  });

  return Object.values(months).sort((a, b) => a.month.localeCompare(b.month));
}
