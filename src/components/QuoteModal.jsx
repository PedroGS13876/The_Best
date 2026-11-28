import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Mail, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export default function QuoteModal({ isOpen, onClose, defaultService = '' }) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(defaultService);
  const [details, setDetails] = useState('');

  useEffect(() => {
    setService(defaultService || 'Adequação NR-12');
  }, [defaultService]);

  if (!isOpen) return null;

  const buildMessage = () => {
    return `Olá, equipe The Best Inova Simples! Gostaria de solicitar um orçamento.\n\n*Nome:* ${name || 'Não informado'}\n*Empresa:* ${company || 'Não informada'}\n*Área / Serviço:* ${service}\n*Detalhes:* ${details || 'Gostaria de agendar uma conversa técnica.'}`;
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(`Solicitação de Orçamento - ${service} (${company || name || 'Site'})`);
    const body = encodeURIComponent(buildMessage().replace(/\*/g, ''));
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="text-xs font-bold uppercase tracking-wider text-[#111B69] bg-blue-50 px-3 py-1 rounded-full">
          Atendimento Técnico Direto
        </span>
        <h3 className="text-2xl font-extrabold text-slate-900 mt-3">
          Solicitar Orçamento
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          Preencha os dados abaixo para iniciar seu atendimento imediato com nossa engenharia.
        </p>

        <form onSubmit={handleWhatsApp} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Seu Nome</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Carlos Silva"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#111B69] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Empresa</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Nome da empresa"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#111B69] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Serviço / Norma</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#111B69] focus:outline-none bg-white"
              >
                <option value="NR-11 (Talhas e Movimentação de Cargas)">NR-11 (Talhas e Cargas)</option>
                <option value="NR-12 (Segurança em Máquinas)">NR-12 (Máquinas e Equipamentos)</option>
                <option value="NR-35 (Trabalho em Altura)">NR-35 (Trabalho em Altura)</option>
                <option value="Engenharia e Projetos Industriais">Engenharia e Projetos Industriais</option>
                <option value="Aplicativos Personalizados / Sistemas">Aplicativos Personalizados</option>
                <option value="Dashboards BI e Automação">Dashboards BI e Automação</option>
                <option value="Gêmeos Digitais / Treinamento VR">Gêmeos Digitais / VR</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
              Descreva sua necessidade (opcional)
            </label>
            <textarea
              rows="3"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Quantidade de máquinas, equipamentos, prazo desejado ou dúvida técnica..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#111B69] focus:outline-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              Enviar via WhatsApp
            </button>
            <button
              type="button"
              onClick={handleEmail}
              className="flex-1 bg-[#111B69] hover:bg-[#1E2F97] text-white font-bold text-sm py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Enviar por E-mail
            </button>
          </div>
        </form>

        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Resposta rápida da engenharia
          </span>
          <span>{COMPANY_INFO.phoneDisplay}</span>
        </div>
      </div>
    </div>
  );
}