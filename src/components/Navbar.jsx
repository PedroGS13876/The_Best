// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import LogoTheBest from './LogoTheBest';

const NAV_LINKS = [
  { label: 'Início', path: '/' },
  { label: 'Treinamentos', path: '/treinamentos' },
  { label: 'Soluções & Tech', path: '/solucoes' },
  { label: 'Cases de Sucesso', path: '/cases-de-sucesso' },
  { label: 'Simule sua fábrica', path: '/simule-sua-fabrica' },
  { label: 'Sobre', path: '/sobre' },
];

export default function Navbar({ currentPath, navigate, onOpenQuote }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (path) => {
    navigate(path);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isItemActive = (itemPath) => {
    if (itemPath === '/treinamentos') {
      return ['/treinamentos', '/nr11', '/nr12', '/nr35', '/nr1'].includes(currentPath);
    }
    if (itemPath === '/cases-de-sucesso') {
      return ['/cases-de-sucesso', '/projetos'].includes(currentPath);
    }
    if (itemPath === '/simule-sua-fabrica') {
      return ['/simule-sua-fabrica', '/simulacoes'].includes(currentPath);
    }
    return currentPath === itemPath;
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <div className="max-w-7xl mx-auto bg-[#04071A]/95 backdrop-blur-xl border border-blue-400/20 rounded-2xl px-4 sm:px-6 py-3 shadow-2xl flex items-center justify-between">
        <button onClick={() => handleNav('/')} className="text-left focus:outline-none cursor-pointer">
          <LogoTheBest />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#070B28] border border-blue-900/60 p-1 rounded-2xl">
          {NAV_LINKS.map((item) => {
            const active = isItemActive(item.path);
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#111B69] font-semibold shadow-sm'
                    : 'text-blue-100/85 hover:text-white hover:bg-[#111B69]/70'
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
            className="inline-flex items-center gap-1.5 bg-white text-[#111B69] hover:bg-blue-50 font-semibold text-sm px-4 py-2.5 rounded-xl transition-all shadow-md cursor-pointer"
          >
            Solicitar Orçamento
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-xl text-white hover:bg-[#111B69]/60 cursor-pointer"
          aria-label="Abrir menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 bg-[#04071A]/98 backdrop-blur-xl border border-blue-400/20 rounded-2xl p-4 shadow-2xl space-y-1">
          {NAV_LINKS.map((item) => {
            const active = isItemActive(item.path);
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  active ? 'bg-white text-[#111B69] font-bold' : 'text-blue-100 hover:bg-[#111B69]/70'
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
            className="w-full mt-2 bg-white text-[#111B69] font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
          >
            Solicitar Orçamento
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}