import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, SOLO_GAMES } from '../../data/games';
import { GameTile } from '../Cards';
import Icon from '../Icons';
import { useFavorites } from '../store';

const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function GamesScreen() {
  const [params] = useSearchParams();
  const [cat, setCat] = useState(params.get('cat') || 'todos');
  const [q, setQ] = useState('');
  const { favs } = useFavorites();
  const input = useRef(null);

  useEffect(() => {
    if (params.get('busca')) input.current?.focus();
  }, [params]);

  const list = useMemo(() => {
    const term = norm(q.trim());
    return SOLO_GAMES.filter((g) => {
      if (cat === 'favoritos' && !favs.includes(g.id)) return false;
      if (cat !== 'todos' && cat !== 'favoritos' && g.category !== cat) return false;
      return !term || norm(`${g.title} ${g.tagline}`).includes(term);
    });
  }, [q, cat, favs]);

  const chips = [{ id: 'todos', label: 'Todos' }, { id: 'favoritos', label: '♥ Favoritos' }, ...CATEGORIES.filter((c) => c.id !== 'grupo')];

  return (
    <div>
      <div className="sticky top-0 z-sticky bg-canvas/95 pb-3 pt-4 backdrop-blur" style={{ paddingTop: 'max(16px, env(safe-area-inset-top))' }}>
        <h1 className="px-4 font-display text-[20px] font-black uppercase text-ink">Jogos</h1>
        <div className="relative mx-4 mt-3">
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar jogo" aria-label="Buscar jogo" className="input h-12 pl-12 text-[16px]" />
          {q && (
            <button type="button" onClick={() => setQ('')} aria-label="Limpar busca" className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-muted">
              <Icon name="close" className="h-5 w-5" />
            </button>
          )}
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto px-4" role="tablist" aria-label="Gênero">
          {chips.map((c) => (
            <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} onClick={() => setCat(c.id)} className={`btn h-10 shrink-0 px-4 ${cat === c.id ? 'bg-lime text-lime-ink' : 'bg-white/10 text-ink'}`}>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <p className="px-6 pt-16 text-center text-body-lg text-muted">
          {cat === 'favoritos' ? 'Toque no coração de um jogo para guardá-lo aqui.' : 'Nenhum jogo encontrado.'}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 px-4 pt-2">
          {list.map((g) => (
            <GameTile key={g.id} game={g} />
          ))}
        </div>
      )}
    </div>
  );
}
