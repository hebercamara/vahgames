import React, { useEffect, useState } from 'react';
import { RANKED_GAMES } from '../data/games';

// Ranking geral real (public/js/vah-ranking.js): melhor resultado de cada nome em cada jogo
export const GeneralRanking = () => {
  const [game, setGame] = useState(RANKED_GAMES[0][0]);
  const [data, setData] = useState(null);

  useEffect(() => {
    let alive = true;
    setData(null);
    const load = () => {
      if (!window.VAHRanking) return;
      window.VAHRanking.top(game, 5).then((res) => alive && setData(res));
    };
    if (window.VAHRanking) load();
    else window.addEventListener('load', load, { once: true });
    return () => {
      alive = false;
      window.removeEventListener('load', load);
    };
  }, [game]);

  const unit = game === 'arthur' ? 'fases' : 'pts';

  return (
    <div id="ranking" className="panel flex min-w-0 scroll-mt-24 flex-col">
      <h2 className="subheading">Ranking geral</h2>
      <p className="mb-3 text-body-md text-muted">Os melhores resultados de cada jogo.</p>
      <div className="no-scrollbar -mx-5 mb-4 flex gap-2 overflow-x-auto px-5 md:flex-wrap md:overflow-visible" role="tablist" aria-label="Jogo do ranking">
        {RANKED_GAMES.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={game === id}
            onClick={() => setGame(id)}
            className={`btn h-[34px] shrink-0 px-4 ${game === id ? 'bg-lime text-lime-ink' : 'bg-white/10 text-ink hover:bg-white/20'}`}
          >
            {label}
          </button>
        ))}
      </div>
      {!data ? (
        <p className="text-body-md text-muted">Carregando…</p>
      ) : data.entries.length === 0 ? (
        <p className="text-body-md text-muted">Ninguém no ranking ainda. Jogue e seja o primeiro!</p>
      ) : (
        <ol className="flex flex-col gap-2">
          {data.entries.map((item, index) => (
            <li key={item.name} className="flex items-center gap-3 rounded-full bg-white/[0.05] py-2 pl-2 pr-4">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[14px] font-black ${
                  index === 0 ? 'bg-lime text-lime-ink' : 'bg-white/10 text-ink'
                }`}
              >
                {index + 1}
              </span>
              <span className="flex-1 truncate text-body-lg font-bold text-ink">{item.name}</span>
              <span className="text-body-md font-extrabold text-violet-bright">
                {item.score.toLocaleString('pt-BR')} {unit}
              </span>
            </li>
          ))}
        </ol>
      )}
      {data && !data.online && (
        <p className="mt-3 text-caption text-muted">Ranking online indisponível: mostrando os resultados deste aparelho.</p>
      )}
      <button type="button" className="btn-ghost mt-4 self-start px-4" onClick={() => window.VAHRanking?.show(game)}>
        Ver top 10
      </button>
    </div>
  );
};

export default GeneralRanking;
