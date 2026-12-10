import React, { useState } from 'react';

// Código aberto usado dentro do app (licenças completas ficam junto dos arquivos em public/games)
const CREDITS = [
  ['Tetris', 'react-tetris', 'Apache-2.0'],
  ['Pac-Man', 'mumuy/pacman', 'MIT'],
  ['2048', 'gabrielecirulli/2048', 'MIT'],
  ['Hextris', 'Hextris/hextris', 'GPL-3.0'],
  ['Torre', 'iamkun/tower_game', 'MIT'],
  ['Sudoku (motor)', 'sudoku.js', 'MIT'],
  ['Fontes Outfit e Unbounded', 'Google Fonts', 'SIL OFL 1.1'],
  ['Fonte Press Start 2P', 'Google Fonts', 'SIL OFL 1.1'],
];

export default function MoreScreen() {
  const [open, setOpen] = useState(false);
  const clear = () => {
    if (window.confirm('Apagar favoritos e jogos recentes deste aparelho?')) {
      try {
        ['vah:app:favoritos', 'vah:app:recentes'].forEach((k) => localStorage.removeItem(k));
      } catch {
        /* ignora */
      }
      window.location.reload();
    }
  };
  return (
    <div className="px-4 pt-4">
      <h1 className="mb-4 font-display text-[20px] font-black uppercase text-ink">Mais</h1>

      <div className="panel mb-4 flex items-center gap-4">
        <img src="/images/site/logo.png" alt="VAH Games" className="h-10 w-auto" />
        <p className="text-[13px] leading-snug text-body">Jogos para jogar sozinho, com amigos ou contra o computador. Tudo dentro do app, sem anúncios.</p>
      </div>

      <div className="panel mb-4">
        <h2 className="subheading mb-3">Internet e ranking</h2>
        <p className="text-body-md text-muted">O ranking geral precisa de internet. Os jogos funcionam sem conexão, e os pontos ficam guardados no aparelho até o ranking voltar.</p>
      </div>

      <div className="panel mb-4">
        <button type="button" className="flex min-h-11 w-full items-center justify-between text-left" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span className="subheading">Créditos e licenças</span>
          <span className="text-lime">{open ? '−' : '+'}</span>
        </button>
        {open && (
          <ul className="mt-3 flex flex-col gap-2 text-[13px]">
            {CREDITS.map(([name, src, lic]) => (
              <li key={name} className="flex items-baseline justify-between gap-3 border-b border-line pb-2 last:border-0">
                <span className="text-ink">
                  {name} <span className="text-muted">· {src}</span>
                </span>
                <span className="shrink-0 font-bold text-violet-bright">{lic}</span>
              </li>
            ))}
            <li className="pt-1 text-muted">Xadrez, Damas, Sinuca, Bomba Arena, Quebra-Tijolos, Cobrinha, Termo, Duelo de Mestres, Lousa Mágica e Fazenda: criados para o VAH Games.</li>
          </ul>
        )}
      </div>

      <button type="button" className="btn-ghost h-12 w-full" onClick={clear}>
        Apagar favoritos e recentes
      </button>
      <p className="mt-6 text-center text-caption text-muted">VAH Games · app versão {__APP_VERSION__}</p>
    </div>
  );
}
