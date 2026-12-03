// src/App.jsx
import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import Home from './pages/Home';
import CatalogPage from './pages/CatalogPage';
import SolucoesPage from './pages/SolucoesPage';
import ProjetosPage from './pages/ProjetosPage';
import SobrePage from './pages/SobrePage';
import Simulacoes from './pages/Simulacoes';
import Nr1Page from './pages/Nr1Page';
import NormaPage from './pages/NormaPage';
import { COMPANY_INFO } from './data/siteData';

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
      case '/nr11':
        return <NormaPage normKey="nr11" onOpenQuote={openQuote} />;
      case '/nr12':
        return <NormaPage normKey="nr12" onOpenQuote={openQuote} />;
      case '/nr35':
        return <NormaPage normKey="nr35" onOpenQuote={openQuote} />;
      case '/solucoes':
        return <SolucoesPage onOpenQuote={openQuote} />;
      case '/projetos':
        return <ProjetosPage onOpenQuote={openQuote} />;
      case '/sobre':
        return <SobrePage onOpenQuote={openQuote} />;
      case '/simulacoes':
        return <Simulacoes onOpenQuote={openQuote} />;
      case '/nr1':
        return <Nr1Page onOpenQuote={openQuote} />;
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
        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
          'Olá, The Best Inova Simples! Vim pelo site e gostaria de falar com a engenharia.'
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-105 flex items-center gap-2"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      <QuoteModal
        isOpen={quoteModal.open}
        defaultService={quoteModal.service}
        onClose={() => setQuoteModal({ open: false, service: '' })}
      />
    </div>
  );
}