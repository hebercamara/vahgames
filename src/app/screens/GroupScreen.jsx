import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FARM_GAMES } from '../../data/games';
import Icon from '../Icons';
import { openGame } from '../launch';

export default function GroupScreen() {
  const navigate = useNavigate();
  return (
    <div className="px-4 pt-4">
      <h1 className="font-display text-[20px] font-black uppercase text-ink">Em grupo</h1>
      <p className="mb-5 mt-1 text-body-md text-muted">Jogos da Fazenda para jogar com a turma, passando um celular de mão em mão.</p>
      <ul className="flex flex-col gap-4">
        {FARM_GAMES.map((g) => (
          <li key={g.id} className="overflow-hidden rounded-sm bg-surface-raised" style={{ boxShadow: `inset 4px 0 0 ${g.accent}` }}>
            <div className="flex gap-3 p-3 pl-5">
              <img src={g.image} alt="" className="h-20 w-20 shrink-0 rounded-xs object-cover" loading="lazy" />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-extrabold uppercase text-violet-bright">
                  {g.kind}
                </p>
                <h2 className="text-[16px] font-extrabold leading-tight text-ink">{g.title}</h2>
                <p className="mt-0.5 text-[12px] font-bold text-muted">{g.players}</p>
              </div>
            </div>
            <p className="px-5 pb-3 text-[13px] leading-snug text-body">{g.tagline}</p>
            <div className="px-3 pb-3 pl-5">
              <button type="button" className="btn-lime h-12 w-full text-[16px]" onClick={() => openGame(navigate, g)}>
                <Icon name="play" className="h-4 w-4" /> Jogar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
