import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TelestrationsGame from './games/Telestrations/index';
import XadrezGame from './games/Xadrez/index';
import DamasGame from './games/Damas/index';
import QuebraTijolosGame from './games/QuebraTijolos/index';
import TermoGame from './games/Termo/index';
import SudokuGame from './games/Sudoku/index';
import CobrinhaGame from './games/Cobrinha/index';
import DueloDeMestresGame from './games/DueloDeMestres/index';
import SinucaGame from './games/Sinuca/index';
import BombaArena from './games/BombaArena/index';
import AppLayout from './app/AppLayout';
import StaticGameFrame from './app/StaticGameFrame';
import HomeScreen from './app/screens/HomeScreen';
import GamesScreen from './app/screens/GamesScreen';
import GroupScreen from './app/screens/GroupScreen';
import RankingScreen from './app/screens/RankingScreen';
import MoreScreen from './app/screens/MoreScreen';
import { isAppMode, isEmbedded } from './app/env';

// No app (APK, PWA instalado ou ?app=1) a interface é a do celular; no site fica a Home de sempre
const APP = isAppMode();

// Jogos servidos como páginas estáticas em public/games
const redirectTo = (url, title) => {
  // no app o jogo abre dentro da moldura (com botão voltar); no site, em página própria
  if (APP) return () => <StaticGameFrame src={url} title={title} />;
  const Redirect = () => {
    window.location.replace(url);
    return null;
  };
  return Redirect;
};
// /tetris aponta para o Tetris (react-tetris, Apache-2.0)
const RedirectToTetris = redirectTo('/games/react-tetris/index.html', 'Tetris');
// /pacman aponta para o Pac-Man (mumuy/pacman, MIT)
const RedirectToPacman = redirectTo('/games/pacman/index.html', 'Pac-Man');
// /2048 aponta para o 2048 (gabrielecirulli/2048, MIT)
const RedirectTo2048 = redirectTo('/games/2048/index.html', '2048');
// /hextris aponta para o Hextris (Hextris/hextris, GPL-3.0)
const RedirectToHextris = redirectTo('/games/hextris/index.html', 'Hextris');
// /torre aponta para a Torre (iamkun/tower_game, MIT)
const RedirectToTorre = redirectTo('/games/torre/index.html', 'Torre');

function App() {
  // O link "voltar" de um jogo em HTML abre o app dentro da moldura: avisa a moldura e some
  if (APP && isEmbedded()) {
    window.parent.postMessage({ vah: 'home' }, window.location.origin);
    return null;
  }
  return (
    <Router>
      <div className="min-h-screen bg-canvas font-sans text-body antialiased">
        <Routes>
          {APP ? (
            <Route element={<AppLayout />}>
              <Route path="/" element={<HomeScreen />} />
              <Route path="/jogos" element={<GamesScreen />} />
              <Route path="/grupo" element={<GroupScreen />} />
              <Route path="/ranking" element={<RankingScreen />} />
              <Route path="/mais" element={<MoreScreen />} />
            </Route>
          ) : (
            <Route path="/" element={<Home />} />
          )}
          <Route path="/jogar" element={<StaticGameFrame />} />
          <Route path="/telestrations/*" element={<TelestrationsGame />} />
          <Route path="/tetris" element={<RedirectToTetris />} />
          <Route path="/pacman" element={<RedirectToPacman />} />
          <Route path="/xadrez" element={<XadrezGame />} />
          <Route path="/damas" element={<DamasGame />} />
          <Route path="/quebra-tijolos" element={<QuebraTijolosGame />} />
          <Route path="/2048" element={<RedirectTo2048 />} />
          <Route path="/termo" element={<TermoGame />} />
          <Route path="/sudoku" element={<SudokuGame />} />
          <Route path="/cobrinha" element={<CobrinhaGame />} />
          <Route path="/duelo-de-mestres" element={<DueloDeMestresGame />} />
          <Route path="/sinuca" element={<SinucaGame />} />
          <Route path="/bomba-arena" element={<BombaArena />} />
          <Route path="/hextris" element={<RedirectToHextris />} />
          <Route path="/torre" element={<RedirectToTorre />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
