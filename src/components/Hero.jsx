import React from 'react';
import { ArrowRight, CheckCircle2, Play, Shield, Star, Users, Zap } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-600/20 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-300 mb-8 shadow-inner animate-pulse">
          <span className="flex h-2 w-2 rounded-full bg-brand-400"></span>
          <span>NovaFlow 2.0 is Live &middot; Automate 10x Faster with AI</span>
          <ArrowRight className="w-3.5 h-3.5 text-brand-300" />
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.12]">
          Supercharge your workflow with{' '}
          <span className="gradient-text">intelligent enterprise automation</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed">
          Connect your stack, orchestrate complex pipelines, and automate operational tasks with autonomous AI agents. Built for modern high-growth teams.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-base shadow-xl shadow-brand-600/30 hover:shadow-brand-500/40 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Start 14-day Free Trial
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#demo"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl glass-panel text-slate-200 hover:text-white hover:bg-slate-900/90 font-medium text-base transition-all duration-200"
          >
            <Play className="w-4 h-4 text-brand-400 fill-brand-400" />
            Watch 2-min Demo
          </a>
        </div>

        {/* Social proof highlights */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-400">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>5-minute instant setup</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>SOC2 Type II certified</span>
          </div>
        </div>

        {/* Product UI Mockup */}
        <div className="mt-16 sm:mt-20 relative mx-auto max-w-5xl">
          <div className="glass-panel-glow rounded-2xl p-2 sm:p-4 shadow-2xl shadow-brand-900/30 border border-slate-700/60">
            {/* Window control bar */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800/80 mb-3 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <div className="font-mono text-slate-400 text-xs px-3 py-1 rounded bg-slate-900/90 border border-slate-800">
                app.novaflow.io/pipelines/live-dashboard
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Live Sync
                </span>
              </div>
            </div>

            {/* Dashboard Mockup Grid */}
            <div className="bg-slate-950/90 rounded-xl p-4 sm:p-6 text-left border border-slate-900 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="glass-panel p-4 rounded-xl border border-slate-800/80">
                  <div className="text-xs text-slate-400">Automated Actions</div>
                  <div className="text-2xl font-bold text-white mt-1">1,482,900</div>
                  <div className="text-xs text-emerald-400 mt-2 font-medium">↑ +32.4% this month</div>
                </div>
                <div className="glass-panel p-4 rounded-xl border border-slate-800/80">
                  <div className="text-xs text-slate-400">Hours Saved / Team</div>
                  <div className="text-2xl font-bold text-white mt-1">428 hrs</div>
                  <div className="text-xs text-brand-400 mt-2 font-medium">ROI 14.8x average</div>
                </div>
                <div className="glass-panel p-4 rounded-xl border border-slate-800/80">
                  <div className="text-xs text-slate-400">Pipeline Success Rate</div>
                  <div className="text-2xl font-bold text-emerald-400 mt-1">99.98%</div>
                  <div className="text-xs text-slate-400 mt-2 font-medium">0 failed tasks today</div>
                </div>
              </div>

              {/* Pipeline Flow Visualization */}
              <div className="glass-panel p-4 sm:p-5 rounded-xl border border-slate-800/80">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-slate-200">Active Workflow: Real-time Customer Onboarding & Sync</span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">Running</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex flex-col justify-between">
                    <span className="text-slate-400">Trigger: Webhook</span>
                    <span className="font-semibold text-white mt-2">Stripe Checkout Created</span>
                    <span className="text-emerald-400 mt-2">Latency: 12ms</span>
                  </div>
                  <div className="p-3 rounded-lg bg-brand-950/40 border border-brand-500/30 flex flex-col justify-between">
                    <span className="text-brand-300">Agent: AI Qualifier</span>
                    <span className="font-semibold text-white mt-2">Enrich CRM & Classify Segment</span>
                    <span className="text-brand-400 mt-2">Nova LLM v2</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex flex-col justify-between">
                    <span className="text-slate-400">Action: Provisioning</span>
                    <span className="font-semibold text-white mt-2">Deploy Workspace & Invite</span>
                    <span className="text-slate-400 mt-2">AWS + GitHub API</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex flex-col justify-between">
                    <span className="text-slate-400">Notification</span>
                    <span className="font-semibold text-white mt-2">Slack Alert + Welcome Email</span>
                    <span className="text-emerald-400 mt-2">Delivered 100%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
