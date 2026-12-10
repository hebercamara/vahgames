import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import Icon from './Icons';
import NativeBridge from './native';

const TABS = [
  { to: '/', label: 'Início', icon: 'home', end: true },
  { to: '/jogos', label: 'Jogos', icon: 'games' },
  { to: '/grupo', label: 'Em grupo', icon: 'barn' },
  { to: '/ranking', label: 'Ranking', icon: 'trophy' },
  { to: '/mais', label: 'Mais', icon: 'more' },
];

// Casca do app: conteúdo rolável e barra de abas fixa embaixo, ao alcance do polegar
export default function AppLayout() {
  return (
    <div className="vah-app min-h-screen bg-canvas">
      <NativeBridge />
      <div className="vah-app-content mx-auto max-w-[640px]">
        <Outlet />
      </div>
      <nav aria-label="Navegação do app" className="vah-tabbar fixed inset-x-0 bottom-0 z-sticky border-t border-line bg-canvas/95 backdrop-blur">
        <ul className="mx-auto flex h-16 max-w-[640px] items-stretch justify-around px-1">
          {TABS.map((t) => (
            <li key={t.to} className="flex-1">
              <NavLink to={t.to} end={t.end} className={({ isActive }) => `group flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-extrabold ${isActive ? 'text-ink' : 'text-lavender'}`}>
                {({ isActive }) => (
                  <>
                    <span className={`flex h-8 w-14 items-center justify-center rounded-full transition ${isActive ? 'bg-lime text-lime-ink' : 'group-active:bg-white/10'}`}>
                      <Icon name={t.icon} className="h-[22px] w-[22px]" />
                    </span>
                    {t.label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
