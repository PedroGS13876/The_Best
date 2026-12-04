// src/App.jsx
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import Home from './pages/Home';
import TreinamentosPage from './pages/TreinamentosPage';
import SolucoesPage from './pages/SolucoesPage';
import ProjetosPage from './pages/ProjetosPage';
import SobrePage from './pages/SobrePage';
import Simulacoes from './pages/Simulacoes';
import { CONTATOS } from './data/siteContent';

export function WhatsAppIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.353.614 4.65 1.78 6.674L2.56 29.333l6.854-1.797A13.26 13.26 0 0 0 16 29.333c7.364 0 13.333-5.969 13.333-13.333S23.364 2.667 16 2.667Zm7.772 18.855c-.324.912-1.883 1.744-2.617 1.855-.669.102-1.515.145-2.444-.151-.563-.179-1.287-.418-2.212-.816-3.892-1.681-6.433-5.605-6.628-5.865-.195-.26-1.584-2.107-1.584-4.018 0-1.911 1.001-2.851 1.356-3.241.355-.39.775-.487 1.033-.487.258 0 .516.003.742.014.238.012.557-.09.872.665.324.776 1.101 2.687 1.198 2.882.097.195.162.422.032.682-.129.26-.194.422-.388.65-.194.228-.408.509-.583.683-.194.194-.396.405-.17.794.226.389 1.005 1.658 2.157 2.684 1.482 1.321 2.731 1.73 3.12 1.925.389.195.615.162.842-.097.227-.26.971-1.132 1.23-1.521.259-.389.518-.324.874-.195.356.13 2.263 1.067 2.651 1.262.389.195.648.292.745.454.097.162.097.94-.227 1.852Z" />
    </svg>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');
  const [quoteModal, setQuoteModal] = useState({ open: false, service: '' });

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
  };

  const openQuote = (service = '') => {
    setQuoteModal({ open: true, service });
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/treinamentos':
        return <TreinamentosPage initialNorma="nr11" onOpenQuote={openQuote} />;
      case '/nr11':
        return <TreinamentosPage initialNorma="nr11" onOpenQuote={openQuote} />;
      case '/nr12':
        return <TreinamentosPage initialNorma="nr12" onOpenQuote={openQuote} />;
      case '/nr35':
        return <TreinamentosPage initialNorma="nr35" onOpenQuote={openQuote} />;
      case '/nr1':
        return <TreinamentosPage initialNorma="nr1" onOpenQuote={openQuote} />;
      case '/solucoes':
        return <SolucoesPage onOpenQuote={openQuote} />;
      case '/cases-de-sucesso':
      case '/projetos':
        return <ProjetosPage onOpenQuote={openQuote} />;
      case '/simule-sua-fabrica':
      case '/simulacoes':
        return <Simulacoes onOpenQuote={openQuote} />;
      case '/sobre':
        return <SobrePage onOpenQuote={openQuote} />;
      default:
        return <Home navigate={navigate} onOpenQuote={openQuote} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar currentPath={currentPath} navigate={navigate} onOpenQuote={openQuote} />

      <main className="flex-1">{renderPage()}</main>

      <Footer navigate={navigate} onOpenQuote={openQuote} />

      {/* Botão Flutuante de WhatsApp */}
      <a
        href={`https://wa.me/${CONTATOS.whatsappPrincipal}?text=${encodeURIComponent(
          'Olá, The Best Inova Simples! Vim pelo site e gostaria de falar com a engenharia.'
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-105 flex items-center justify-center"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>

      <QuoteModal
        isOpen={quoteModal.open}
        defaultService={quoteModal.service}
        onClose={() => setQuoteModal({ open: false, service: '' })}
      />
    </div>
  );
}