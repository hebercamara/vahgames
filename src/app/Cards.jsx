import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES, categoryLabel } from '../data/games';
import Icon from './Icons';
import { openGame } from './launch';
import { useFavorites } from './store';

const gradientOf = (cat) => CATEGORIES.find((c) => c.id === cat)?.gradient ?? 'bg-grad-violet';

export function FavButton({ id, className = '' }) {
  const { has, toggle } = useFavorites();
  const on = has(id);
  return (
    <button
      type="button"
      aria-label={on ? 'Tirar dos favoritos' : 'Adicionar aos favoritos'}
      aria-pressed={on}
      onClick={(e) => {
        e.stopPropagation();
        toggle(id);
      }}
      className={`flex h-11 w-11 items-center justify-center rounded-full bg-black/45 backdrop-blur transition active:scale-90 ${on ? 'text-[#FF5B8A]' : 'text-white'} ${className}`}
    >
      <Icon name="heart" className="h-[22px] w-[22px]" filled={on} />
    </button>
  );
}

// Card de grade (2 por linha)
export function GameTile({ game }) {
  const navigate = useNavigate();
  return (
    <div className="relative min-w-0">
      <button type="button" onClick={() => openGame(navigate, game)} className="group block w-full text-left active:scale-[0.97]" style={{ transition: 'transform .12s' }}>
        <div className={`relative aspect-[16/10] w-full overflow-hidden rounded-xs ${gradientOf(game.category)}`}>
          <img src={game.image} alt="" loading="lazy" className="h-full w-full object-cover" />
          {game.isNew && <span className="absolute left-2 top-2 rounded-full bg-lime px-2 py-0.5 text-[10px] font-black uppercase text-lime-ink">Novo</span>}
        </div>
        <p className="mt-2 truncate text-[15px] font-extrabold leading-tight text-ink">{game.title}</p>
        <p className="truncate text-[12px] font-bold text-muted">{categoryLabel(game.category)}</p>
      </button>
      <FavButton id={game.id} className="absolute right-1 top-1" />
    </div>
  );
}

// Card grande do carrossel de destaques
export function FeatureCard({ game }) {
  const navigate = useNavigate();
  return (
    <article className="w-[82vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-sm bg-surface-raised shadow-lift">
      <div className={`relative aspect-[16/10] ${gradientOf(game.category)}`}>
        <img src={game.image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-surface-raised to-transparent" />
        <FavButton id={game.id} className="absolute right-2 top-2" />
        <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-extrabold uppercase text-ink backdrop-blur">{categoryLabel(game.category)}</span>
      </div>
      <div className="flex flex-col gap-3 p-4 pt-1">
        <div className="min-w-0">
          <h3 className="truncate font-display text-[17px] font-black uppercase leading-tight text-ink">{game.title}</h3>
          <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-muted">{game.tagline}</p>
        </div>
        <button type="button" className="btn-lime h-12 w-full text-[16px]" onClick={() => openGame(navigate, game)}>
          <Icon name="play" className="h-4 w-4" /> Jogar
        </button>
      </div>
    </article>
  );
}

// Linha compacta (continuar jogando)
export function MiniCard({ game }) {
  const navigate = useNavigate();
  return (
    <button type="button" onClick={() => openGame(navigate, game)} className="w-[132px] shrink-0 text-left active:scale-95" style={{ transition: 'transform .12s' }}>
      <div className={`aspect-[16/10] w-full overflow-hidden rounded-xs ${gradientOf(game.category)}`}>
        <img src={game.image} alt="" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <p className="mt-1.5 truncate text-[13px] font-extrabold text-ink">{game.title}</p>
    </button>
  );
}
