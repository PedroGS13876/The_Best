// src/components/QuoteModal.jsx
import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, Send } from 'lucide-react';

const ESTADO_INICIAL = {
  nome: '',
  empresa: '',
  telefone: '',
  necessidade: '',
};

// Hook/função reservada no site para integração futura com a API do CRM
async function enviarParaCRM(payload) {
  const crmEndpoint = import.meta.env.VITE_CRM_API_URL;
  if (!crmEndpoint) {
    return { ok: true, pendenteIntegracao: true, payload };
  }

  const response = await fetch(crmEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Falha ao enviar para o CRM');
  }

  return response.json().catch(() => ({ ok: true }));
}

export default function QuoteModal({ isOpen, onClose }) {
  const [form, setForm] = useState(ESTADO_INICIAL);
  const [enviando, setEnviando] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setStatus(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (campo, valor) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    if (status) setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.nome.trim() ||
      !form.empresa.trim() ||
      !form.telefone.trim() ||
      !form.necessidade.trim()
    ) {
      setStatus({
        tipo: 'erro',
        texto: 'Preencha Nome, Empresa, Telefone e Descreva sua necessidade.',
      });
      return;
    }

    setEnviando(true);
    setStatus(null);

    try {
      await enviarParaCRM({
        nome: form.nome.trim(),
        empresa: form.empresa.trim(),
        telefone: form.telefone.trim(),
        necessidade: form.necessidade.trim(),
        dataEnvio: new Date().toISOString(),
      });

      setStatus({
        tipo: 'sucesso',
        texto: 'Solicitação enviada com sucesso.',
      });
      setForm(ESTADO_INICIAL);
    } catch (err) {
      setStatus({
        tipo: 'erro',
        texto: err?.message || 'Não foi possível enviar no momento.',
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#070B28]/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-3xl border border-blue-900/20 shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-br from-[#070B28] via-[#111B69] to-[#172554] text-white px-6 py-5 flex items-center justify-between border-b border-blue-400/15">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-blue-200 bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-full">
              Atendimento Técnico Direto
            </span>
            <h2 className="text-xl font-extrabold mt-1.5">Solicitar Orçamento</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-slate-800 bg-[#EEF2FF]/35">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[#070B28] mb-1.5">
              Nome
            </label>
            <input
              type="text"
              required
              value={form.nome}
              onChange={(e) => handleChange('nome', e.target.value)}
              placeholder="Ex.: Carlos Silva"
              className="w-full rounded-xl border border-blue-900/20 bg-white focus:border-[#111B69] focus:ring-2 focus:ring-[#111B69]/15 px-4 py-2.5 text-sm outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-[#070B28] mb-1.5">
                Empresa
              </label>
              <input
                type="text"
                required
                value={form.empresa}
                onChange={(e) => handleChange('empresa', e.target.value)}
                placeholder="Nome da empresa"
                className="w-full rounded-xl border border-blue-900/20 bg-white focus:border-[#111B69] focus:ring-2 focus:ring-[#111B69]/15 px-4 py-2.5 text-sm outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-[#070B28] mb-1.5">
                Telefone
              </label>
              <input
                type="tel"
                required
                value={form.telefone}
                onChange={(e) => handleChange('telefone', e.target.value)}
                placeholder="(11) 99999-9999"
                className="w-full rounded-xl border border-blue-900/20 bg-white focus:border-[#111B69] focus:ring-2 focus:ring-[#111B69]/15 px-4 py-2.5 text-sm outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[#070B28] mb-1.5">
              Descreva sua necessidade
            </label>
            <textarea
              rows={4}
              required
              value={form.necessidade}
              onChange={(e) => handleChange('necessidade', e.target.value)}
              placeholder="Quantidade de máquinas, equipamentos, prazo desejado ou dúvida técnica..."
              className="w-full rounded-xl border border-blue-900/20 bg-white focus:border-[#111B69] focus:ring-2 focus:ring-[#111B69]/15 px-4 py-2.5 text-sm outline-none transition-all resize-none"
            />
          </div>

          {status && (
            <div
              className={`rounded-2xl p-3.5 text-xs font-semibold flex items-center gap-2 border ${
                status.tipo === 'sucesso'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border-rose-200'
              }`}
            >
              {status.tipo === 'sucesso' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span>{status.texto}</span>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#070B28] bg-blue-100/70 hover:bg-blue-100 transition-colors cursor-pointer"
            >
              Fechar
            </button>
            <button
              type="submit"
              disabled={enviando}
              className="inline-flex items-center gap-2 bg-[#111B69] hover:bg-[#070B28] disabled:opacity-60 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {enviando ? 'Enviando...' : 'Enviar Solicitação'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}