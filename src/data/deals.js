// Sample sales pipeline data
export const STAGES = [
  { id: 'prospecting', label: 'Prospecting', probability: 0.1, color: '#94a3b8' },
  { id: 'qualification', label: 'Qualification', probability: 0.25, color: '#60a5fa' },
  { id: 'proposal', label: 'Proposal', probability: 0.5, color: '#818cf8' },
  { id: 'negotiation', label: 'Negotiation', probability: 0.75, color: '#f59e0b' },
  { id: 'closed_won', label: 'Closed Won', probability: 1, color: '#22c55e' },
];

export const deals = [
  { id: 1, name: 'Acme Corp', owner: 'Sarah Lin', stage: 'proposal', value: 84000, closeDate: '2025-10-15' },
  { id: 2, name: 'Northwind Traders', owner: 'Mark Diaz', stage: 'negotiation', value: 132000, closeDate: '2025-10-05' },
  { id: 3, name: 'Globex Industries', owner: 'Sarah Lin', stage: 'qualification', value: 45000, closeDate: '2025-11-02' },
  { id: 4, name: 'Initech', owner: 'Priya Nair', stage: 'prospecting', value: 22000, closeDate: '2025-11-20' },
  { id: 5, name: 'Umbrella LLC', owner: 'Mark Diaz', stage: 'closed_won', value: 98000, closeDate: '2025-09-18' },
  { id: 6, name: 'Hooli Inc', owner: 'Priya Nair', stage: 'proposal', value: 61000, closeDate: '2025-10-28' },
  { id: 7, name: 'Stark Industries', owner: 'Sarah Lin', stage: 'negotiation', value: 210000, closeDate: '2025-10-12' },
  { id: 8, name: 'Wayne Enterprises', owner: 'Mark Diaz', stage: 'qualification', value: 76000, closeDate: '2025-11-08' },
  { id: 9, name: 'Wonka Co', owner: 'Priya Nair', stage: 'closed_won', value: 54000, closeDate: '2025-09-25' },
  { id: 10, name: 'Soylent Corp', owner: 'Sarah Lin', stage: 'prospecting', value: 38000, closeDate: '2025-12-01' },
  { id: 11, name: 'Vandelay Industries', owner: 'Mark Diaz', stage: 'proposal', value: 97000, closeDate: '2025-10-20' },
  { id: 12, name: 'Massive Dynamic', owner: 'Priya Nair', stage: 'negotiation', value: 155000, closeDate: '2025-10-30' },
  { id: 13, name: 'Pied Piper', owner: 'Sarah Lin', stage: 'qualification', value: 29000, closeDate: '2025-11-15' },
  { id: 14, name: 'Aviato', owner: 'Mark Diaz', stage: 'prospecting', value: 18000, closeDate: '2025-12-10' },
  { id: 15, name: 'Hooli XYZ', owner: 'Priya Nair', stage: 'closed_won', value: 71000, closeDate: '2025-09-08' },
];
