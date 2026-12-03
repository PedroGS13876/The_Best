// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import LogoTheBest from './LogoTheBest';

const NAV_LINKS = [
  { label: 'Início', path: '/' },
  { label: 'NR-11', path: '/nr11' },
  { label: 'NR-12', path: '/nr12' },
  { label: 'NR-35', path: '/nr35' },
  { label: 'NR-1', path: '/nr1' },
  { label: 'Soluções & Tech', path: '/solucoes' },
  { label: 'Projetos', path: '/projetos' },
  { label: 'Sobre', path: '/sobre' },
  { label: 'Simulações', path: '/simulacoes' },
];

export default function Navbar({ currentPath, navigate, onOpenQuote }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (path) => {
    navigate(path);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <div className="max-w-7xl mx-auto bg-[#070B28]/85 backdrop-blur-xl border border-white/15 rounded-2xl px-4 sm:px-6 py-3 shadow-2xl flex items-center justify-between">
        <button onClick={() => handleNav('/')} className="text-left focus:outline-none">
          <LogoTheBest />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-white text-[#111B69] font-semibold shadow-sm'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => onOpenQuote('Orçamento Geral')}
            className="inline-flex items-center gap-1.5 bg-white text-[#111B69] hover:bg-blue-50 font-semibold text-sm px-4 py-2.5 rounded-xl transition-all shadow-md"
          >
            Solicitar Orçamento
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-xl text-white hover:bg-white/10"
          aria-label="Abrir menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 bg-[#070B28]/95 backdrop-blur-xl border border-white/15 rounded-2xl p-4 shadow-2xl space-y-1">
          {NAV_LINKS.map((item) => {
            const active = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active ? 'bg-white text-[#111B69] font-bold' : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote('Orçamento Geral');
            }}
            className="w-full mt-2 bg-white text-[#111B69] font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2"
          >
            Solicitar Orçamento
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}