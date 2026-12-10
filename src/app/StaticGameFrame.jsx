import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SystemBars } from '@capacitor/core';
import Icon from './Icons';
import { isNative } from './env';

// Moldura dos jogos em HTML: barra fina com botão voltar e o jogo ocupando o resto da tela
export default function StaticGameFrame({ src: fixedSrc, title: fixedTitle }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const src = fixedSrc || params.get('src') || '/';
  const title = fixedTitle || params.get('t') || 'Jogo';
  // só aceita jogos do próprio app
  const safe = src.startsWith('/games/') ? src : '/';

  useEffect(() => {
    if (isNative()) SystemBars.hide().catch(() => {});
    // o link "voltar" dos jogos abre o app dentro da moldura: ele avisa e voltamos para a Home
    const onMsg = (e) => {
      if (e.origin === window.location.origin && e.data && e.data.vah === 'home') navigate('/', { replace: true });
    };
    window.addEventListener('message', onMsg);
    return () => {
      window.removeEventListener('message', onMsg);
      if (isNative()) SystemBars.show().catch(() => {});
    };
  }, [navigate]);

  return (
    <div className="fixed inset-0 z-top flex flex-col bg-canvas">
      <header className="flex h-12 shrink-0 items-center gap-1 px-1" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
        <button type="button" onClick={() => navigate(-1)} className="flex h-11 w-11 items-center justify-center rounded-full text-ink active:bg-white/10" aria-label="Voltar">
          <Icon name="back" />
        </button>
        <h1 className="min-w-0 flex-1 truncate text-center font-display text-[13px] font-black uppercase text-ink">{title}</h1>
        <span className="w-11" aria-hidden="true" />
      </header>
      <iframe title={title} src={safe} className="min-h-0 w-full flex-1 border-0 bg-black" allow="autoplay; fullscreen; gamepad; accelerometer; gyroscope" />
    </div>
  );
}
