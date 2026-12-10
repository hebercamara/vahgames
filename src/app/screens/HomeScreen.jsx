import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CATEGORIES, GAMES, NEW_GAMES, SOLO_GAMES } from '../../data/games';
import { FeatureCard, GameTile, MiniCard } from '../Cards';
import Icon from '../Icons';
import { openGame } from '../launch';
import { useRecents } from '../store';

const Section = ({ title, action, children }) => (
  <section className="mt-7">
    <div className="mb-3 flex items-end justify-between px-4">
      <h2 className="font-display text-[15px] font-black uppercase text-ink">{title}</h2>
      {action}
    </div>
    {children}
  </section>
);

const count = (cat) => GAMES.filter((g) => g.category === cat).length;

export default function HomeScreen() {
  const navigate = useNavigate();
  const recents = useRecents();
  const recentGames = recents.map((id) => GAMES.find((g) => g.id === id)).filter(Boolean);
  // o jogo mais recente primeiro
  const featured = [...NEW_GAMES.filter((g) => g.latest).reverse(), ...NEW_GAMES.filter((g) => !g.latest)];
  const surprise = () => openGame(navigate, SOLO_GAMES[Math.floor(Math.random() * SOLO_GAMES.length)]);

  return (
    <div>
      <header className="flex items-center justify-between gap-3 px-4 pb-1 pt-4">
        <img src="/images/site/logo.png" alt="VAH Games" className="h-9 w-auto" />
        <div className="flex gap-2">
          <button type="button" onClick={surprise} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-ink active:bg-white/20" aria-label="Surpreenda-me com um jogo">
            <Icon name="dice" />
          </button>
          <Link to="/jogos?busca=1" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-ink active:bg-white/20" aria-label="Buscar jogos">
            <Icon name="search" />
          </Link>
        </div>
      </header>

      <p className="px-4 pt-3 font-display text-[22px] font-black uppercase leading-[1.15] text-ink">
        O que vamos <span className="text-lime">jogar</span> hoje?
      </p>

      <Section title="Novidades">
        <div className="vah-snap no-scrollbar flex gap-3 overflow-x-auto px-4 pb-2">
          {featured.map((g) => (
            <FeatureCard key={g.id} game={g} />
          ))}
        </div>
      </Section>

      {recentGames.length > 0 && (
        <Section title="Continue jogando">
          <div className="no-scrollbar flex gap-3 overflow-x-auto px-4">
            {recentGames.map((g) => (
              <MiniCard key={g.id} game={g} />
            ))}
          </div>
        </Section>
      )}

      <Section title="Gêneros">
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-4">
          {CATEGORIES.filter((c) => c.id !== 'grupo').map((c) => (
            <Link key={c.id} to={`/jogos?cat=${c.id}`} className={`flex h-[76px] w-[132px] shrink-0 flex-col justify-end rounded-xs p-3 active:scale-95 ${c.gradient}`} style={{ transition: 'transform .12s' }}>
              <span className="text-[15px] font-black leading-tight text-ink">{c.label}</span>
              <span className="text-[11px] font-bold text-muted">{count(c.id)} {count(c.id) === 1 ? 'jogo' : 'jogos'}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        title="Todos os jogos"
        action={
          <Link to="/jogos" className="text-[13px] font-extrabold text-lime">
            Ver tudo
          </Link>
        }
      >
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 px-4">
          {SOLO_GAMES.map((g) => (
            <GameTile key={g.id} game={g} />
          ))}
        </div>
      </Section>

      <Link to="/grupo" className="mx-4 mt-8 flex items-center gap-4 rounded-sm bg-grad-olive p-4 active:opacity-80">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lime text-lime-ink">
          <Icon name="barn" />
        </span>
        <span className="min-w-0">
          <span className="block font-display text-[14px] font-black uppercase text-ink">Jogos em grupo</span>
          <span className="block text-[13px] text-body">Um celular, vários amigos: a turma da Fazenda.</span>
        </span>
      </Link>
    </div>
  );
}
