import React from 'react';
import { Sparkles, Github, Twitter, Linkedin } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: ['Features', 'Integrations', 'Enterprise', 'Security', 'Roadmap', 'Changelog'],
    Solutions: ['DevOps & CI/CD', 'Customer Support', 'RevOps & Sales', 'Data Pipelines', 'Finance Ops'],
    Resources: ['Documentation', 'API Reference', 'SDK Downloads', 'Community Discord', 'Guides & Tutorials'],
    Company: ['About Us', 'Careers', 'Blog', 'Press Kit', 'Contact', 'Partners'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Security Policy', 'Cookie Settings', 'DPA'],
  };

  return (
    <footer className="border-t border-slate-900 bg-slate-950/90 pt-16 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-12 border-b border-slate-900">
          {/* Brand info */}
          <div className="col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg gradient-accent flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                NovaFlow
              </span>
            </div>
            <p className="mt-4 text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              The next-generation autonomous AI orchestration platform for modern software and engineering teams.
            </p>
            <div className="mt-6 flex items-center gap-4 text-slate-500">
              <a href="#" className="hover:text-white transition-colors" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation link columns */}
          {Object.entries(footerLinks).slice(0, 4).map(([category, links]) => (
            <div key={category} className="space-y-3">
              <h5 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">{category}</h5>
              <ul className="space-y-2 text-xs sm:text-sm">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom copyright and legal */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {currentYear} NovaFlow, Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400">Privacy</a>
            <a href="#" className="hover:text-slate-400">Terms</a>
            <a href="#" className="hover:text-slate-400">Security</a>
            <a href="#" className="hover:text-slate-400">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
