import React from 'react';
import { Camera } from 'lucide-react';

export default function EspacoImagem({ src, alt, legenda, proporcao = 'aspect-video' }) {
  if (src) {
    return (
      <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className={`${proporcao} w-full overflow-hidden bg-slate-100`}>
          <img
            src={src}
            alt={alt || legenda}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
        </div>
        {legenda && (
          <figcaption className="px-4 py-2.5 text-xs text-slate-600 bg-slate-50 border-t border-slate-100">
            {legenda}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={`${proporcao} w-full rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/80 flex flex-col items-center justify-center p-6 text-center`}
    >
      <div className="w-11 h-11 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center mb-3">
        <Camera size={22} />
      </div>
      <p className="text-sm font-semibold text-slate-800 max-w-sm">{legenda}</p>
      <span className="text-xs text-slate-500 mt-1">
        Adicione a imagem em <code className="bg-slate-200/70 px-1.5 py-0.5 rounded">public/images/</code>
      </span>
    </div>
  );
}