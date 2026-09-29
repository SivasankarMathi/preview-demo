import React from 'react';

export const SocialProof = () => {
  const logos = [
    { name: 'Vercel', text: '▲ Vercel' },
    { name: 'Linear', text: 'Linear' },
    { name: 'Datadog', text: 'DATADOG' },
    { name: 'Shopify', text: 'Shopify' },
    { name: 'Figma', text: 'Figma' },
    { name: 'Stripe', text: 'stripe' },
  ];

  return (
    <section className="py-12 border-y border-slate-800/60 bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold tracking-wider text-slate-500 uppercase mb-8">
          Trusted by engineering and product leaders at 2,000+ top technology companies
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center opacity-70 hover:opacity-100 transition-opacity">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="text-slate-400 font-bold text-lg sm:text-xl tracking-tight transition-colors hover:text-white"
            >
              {logo.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
