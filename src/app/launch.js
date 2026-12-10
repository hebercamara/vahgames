import { pushRecent } from './store';

// Jogos em HTML (public/games) abrem dentro da moldura do app; os de React abrem pela rota deles
export function gamePath(game) {
  if (game.gameLink.startsWith('/games/')) {
    return `/jogar?src=${encodeURIComponent(game.gameLink)}&t=${encodeURIComponent(game.title)}`;
  }
  return game.gameLink;
}

export function openGame(navigate, game) {
  pushRecent(game.id);
  navigate(gamePath(game));
}
