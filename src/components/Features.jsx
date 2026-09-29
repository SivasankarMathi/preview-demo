import React, { useState } from 'react';
import { 
  Bot, 
  Workflow, 
  Cpu, 
  ShieldCheck, 
  GitBranch, 
  Layers, 
  Zap, 
  BarChart3,
  CheckCircle,
  Database
} from 'lucide-react';

export const Features = () => {
  const [activeTab, setActiveTab] = useState(0);

  const keyFeatures = [
    {
      icon: <Bot className="w-6 h-6 text-brand-400" />,
      title: 'Autonomous AI Agents',
      description: 'Deploy adaptive multi-agent teams that think, plan, and execute multi-step operations without manual intervention.',
    },
    {
      icon: <Workflow className="w-6 h-6 text-brand-400" />,
      title: 'Visual Logic Canvas',
      description: 'Design robust event-driven workflows with intuitive drag-and-drop or code-first TypeScript SDKs.',
    },
    {
      icon: <Zap className="w-6 h-6 text-brand-400" />,
      title: 'Sub-millisecond Execution',
      description: 'Distributed edge runtime ensures pipelines trigger in under 15ms globally with zero cold starts.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-400" />,
      title: 'Enterprise Security & Governance',
      description: 'SOC2 Type II certified, GDPR compliant, with role-based access control and detailed audit trails.',
    },
    {
      icon: <Database className="w-6 h-6 text-brand-400" />,
      title: '500+ Native Connectors',
      description: 'Instantly connect PostgreSQL, Snowflake, Salesforce, Slack, GitHub, OpenAI, and internal REST endpoints.',
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-brand-400" />,
      title: 'Real-time Observability',
      description: 'Full stack tracing, cost tracking per agent, automated error retries, and intelligent fallback alerts.',
    },
  ];

  const tabContents = [
    {
      title: 'Orchestration Engine',
      subtitle: 'Build resilient state machines that scale to millions of concurrent runs',
      badge: 'Zero Latency',
      items: [
        'Automatic exponential backoff with smart retry heuristics',
        'Stateful execution preserved across network drops and restarts',
        'Human-in-the-loop approvals via Slack, Discord, and Email',
      ],
      previewCode: `import { definePipeline, agent } from '@novaflow/sdk';

export const syncWorkflow = definePipeline({
  trigger: 'stripe.subscription.created',
  handler: async (event, ctx) => {
    const customer = await agent.enrich(event.data.customerId);
    await ctx.parallel([
      () => ctx.slack.notify('#growth', \`New plan: \${customer.tier}\`),
      () => ctx.db.workspaces.provision({ org: customer.company })
    ]);
  }
});`
    },
    {
      title: 'Autonomous Intelligence',
      subtitle: 'LLMs equipped with tools, memory, and automated verification',
      badge: 'Multi-Model',
      items: [
        'Dynamic model routing based on cost, latency, and context depth',
        'Long-term vector memory indexed directly from your company docs',
        'Deterministic guardrails that prevent unwanted API invocations',
      ],
      previewCode: `// Multi-agent consensus pipeline
const resolver = new AgentTeam({
  analyst: 'gpt-4o',
  verifier: 'claude-3-5-sonnet',
  guardrail: 'strict-compliance-v3'
});

const report = await resolver.solve({
  input: "Audit churn risk for enterprise account ACME_941",
  tools: [crmTool, billingTool, usageMetricsTool]
});`
    },
    {
      title: 'Developer Experience',
      subtitle: 'Git-based deployments, local CLI sandboxes, and typed schemas',
      badge: 'SDK Ready',
      items: [
        'Test workflows locally with our mock environment simulator',
        'Continuous Integration & CD previews for pipeline definitions',
        'Auto-generated types from external API OpenAPI schemas',
      ],
      previewCode: `$ novaflow dev --tunnel
[info] Local sandbox ready on port 3000
[info] Listening for incoming webhooks...
✓ Validated 14 pipeline definitions in 24ms
✓ Connected to staging cluster [us-east-1]
✓ Hot reload active`
    }
  ];

  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="text-brand-400 font-semibold text-sm tracking-wider uppercase mb-3">
            Engineered for Modern Teams
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Everything you need to automate your company's core operations
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            Say goodbye to fragile webhook scripts and rigid legacy automation tools. NovaFlow provides the foundational fabric for autonomous workflows.
          </p>
        </div>

        {/* 6 Feature Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {keyFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="glass-panel p-8 rounded-2xl hover:border-brand-500/40 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-500/20 transition-all">
                {feat.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feat.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>

        {/* Interactive Deep Dive Showcase */}
        <div id="solutions" className="mt-28 glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-8">
            <div>
              <span className="text-xs uppercase tracking-wider text-brand-400 font-semibold">Deep Dive</span>
              <h3 className="text-2xl font-bold text-white mt-1">Explore NovaFlow Architecture</h3>
            </div>
            
            {/* Tabs */}
            <div className="flex bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
              {tabContents.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    activeTab === idx
                      ? 'bg-brand-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>
          </div>

          {/* Active Tab Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="px-3 py-1 rounded-full bg-brand-500/10 text-brand-300 text-xs font-semibold border border-brand-500/20">
                {tabContents[activeTab].badge}
              </span>
              <h4 className="text-2xl font-bold text-white mt-4">{tabContents[activeTab].title}</h4>
              <p className="text-slate-400 mt-2 text-base">{tabContents[activeTab].subtitle}</p>

              <div className="mt-6 space-y-3">
                {tabContents[activeTab].items.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                    <span className="text-slate-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-400 hover:text-brand-300"
                >
                  Explore SDK documentation &rarr;
                </a>
              </div>
            </div>

            {/* Code / Output view */}
            <div className="rounded-xl overflow-hidden bg-slate-950 border border-slate-800 font-mono text-xs shadow-xl">
              <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <span>workflow.ts</span>
                </span>
                <span className="text-[11px] text-slate-500">TypeScript 5.4</span>
              </div>
              <pre className="p-4 text-slate-300 overflow-x-auto leading-relaxed">
                <code>{tabContents[activeTab].previewCode}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
