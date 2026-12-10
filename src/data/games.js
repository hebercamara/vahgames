// Lista dos jogos do VAH Games, usada pelo site e pelo app.

export const GAMES = [
  {
    id: 'nitro-mania',
    title: 'Nitro Mania',
    image: '/images/site/capa-nitro-mania.jpg',
    rating: 5,
    gameLink: '/games/Nitro Mania.html',
    category: 'corrida',
    tagline: 'Desvie do trânsito e acelere até o limite.',
  },
  {
    id: 'fuga-do-sonic',
    title: 'A Fuga do Sonic',
    image: '/images/site/capa-fuga-do-sonic.jpg',
    rating: 5,
    gameLink: '/games/A Fuga do Sonic.html',
    category: 'acao',
    tagline: 'Corra, pule obstáculos e não pare nunca.',
  },
  {
    id: 'arthur',
    title: 'Arthur: Última Saída',
    image: '/images/site/capa-arthur.jpg',
    rating: 5,
    gameLink: '/games/Arthur Ultima Saida.html',
    category: 'aventura',
    tagline: 'Sobreviva aos zumbis e encontre a saída.',
  },
  {
    id: 'lousa-magica',
    title: 'Lousa Mágica',
    image: '/images/site/capa-lousa-magica.svg',
    rating: 4,
    gameLink: '/telestrations',
    category: 'multijogador',
    tagline: 'Desenhe, adivinhe e ria com os amigos.',
  },
  // Tetris: versão compilada do react-tetris (chvin, Apache-2.0) em public/games/react-tetris
  {
    id: 'tetris',
    title: 'Tetris',
    image: '/images/site/capa-tetris.svg',
    rating: 5,
    gameLink: '/games/react-tetris/index.html',
    category: 'quebra-cabeca',
    tagline: 'Encaixe as peças e limpe as linhas.',
  },
  // Pac-Man: mumuy/pacman (MIT) em public/games/pacman
  {
    id: 'pacman',
    title: 'Pac-Man',
    image: '/images/site/capa-pacman.svg',
    rating: 5,
    gameLink: '/games/pacman/index.html',
    category: 'arcade',
    tagline: 'Coma os pontos e fuja dos fantasmas.',
    isNew: true,
  },
  {
    id: 'xadrez',
    title: 'Xadrez',
    image: '/images/site/capa-xadrez.webp',
    rating: 5,
    gameLink: '/xadrez',
    category: 'tabuleiro',
    tagline: 'Desafie o computador ou um amigo.',
    isNew: true,
  },
  {
    id: 'damas',
    title: 'Damas',
    image: '/images/site/capa-damas.webp',
    rating: 5,
    gameLink: '/damas',
    category: 'tabuleiro',
    tagline: 'Regra brasileira, contra o computador ou a dois.',
    isNew: true,
  },
  {
    id: 'quebra-tijolos',
    title: 'Quebra-Tijolos',
    image: '/images/site/capa-quebra-tijolos.svg',
    rating: 5,
    gameLink: '/quebra-tijolos',
    category: 'arcade',
    tagline: 'Rebata a bola e derrube todos os tijolos.',
    isNew: true,
  },
  // 2048: gabrielecirulli/2048 (MIT) em public/games/2048
  {
    id: '2048',
    title: '2048',
    image: '/images/site/capa-2048.svg',
    rating: 5,
    gameLink: '/games/2048/index.html',
    category: 'quebra-cabeca',
    tagline: 'Junte os números até chegar ao 2048.',
    isNew: true,
  },
  {
    id: 'termo',
    title: 'Termo',
    image: '/images/site/capa-termo.svg',
    rating: 5,
    gameLink: '/termo',
    category: 'quebra-cabeca',
    tagline: 'Descubra a palavra do dia em 6 tentativas.',
    isNew: true,
    latest: true, // leva mais recente: aparece primeiro em Novidades
  },
  // Sudoku: interface própria + motor robatron/sudoku.js (MIT) em src/games/Sudoku
  {
    id: 'sudoku',
    title: 'Sudoku',
    image: '/images/site/capa-sudoku.svg',
    rating: 5,
    gameLink: '/sudoku',
    category: 'quebra-cabeca',
    tagline: 'Complete a grade de 1 a 9 sem repetir.',
    isNew: true,
    latest: true, // leva mais recente: aparece primeiro em Novidades
  },
  {
    id: 'cobrinha',
    title: 'Cobrinha',
    image: '/images/site/capa-cobrinha.svg',
    rating: 5,
    gameLink: '/cobrinha',
    category: 'arcade',
    tagline: 'Coma as frutas, cresça e não bata em nada.',
    isNew: true,
    latest: true, // leva mais recente: aparece primeiro em Novidades
  },
  {
    id: 'duelo-de-mestres',
    title: 'Duelo de Mestres',
    image: '/images/site/capa-duelo-de-mestres.webp',
    rating: 5,
    gameLink: '/duelo-de-mestres',
    category: 'tabuleiro',
    tagline: 'Use as cartas de movimento e derrube o mestre rival.',
    isNew: true,
    latest: true, // leva mais recente: aparece primeiro em Novidades
  },
  {
    id: 'sinuca',
    title: 'Sinuca',
    image: '/images/site/capa-sinuca.webp',
    rating: 5,
    gameLink: '/sinuca',
    category: 'tabuleiro',
    tagline: 'Bola 8: contra o computador ou com um amigo.',
    isNew: true,
    latest: true, // leva mais recente: aparece primeiro em Novidades
  },
  {
    id: 'bomba-arena',
    title: 'Bomba Arena',
    image: '/images/site/capa-bomba-arena.svg',
    rating: 5,
    gameLink: '/bomba-arena',
    category: 'acao',
    tagline: 'Exploda blocos, pegue itens e vença os bots ou um amigo.',
    isNew: true,
    latest: true, // leva mais recente: aparece primeiro em Novidades
  },
  // Hextris: Hextris/hextris (GPL-3.0) em public/games/hextris
  {
    id: 'hextris',
    title: 'Hextris',
    image: '/images/site/capa-hextris.svg',
    rating: 5,
    gameLink: '/games/hextris/index.html',
    category: 'quebra-cabeca',
    tagline: 'Gire o hexágono e junte blocos da mesma cor.',
    isNew: true,
    latest: true, // leva mais recente: aparece primeiro em Novidades
  },
  // Torre: iamkun/tower_game (MIT) em public/games/torre
  {
    id: 'torre',
    title: 'Torre',
    image: '/images/site/capa-torre.svg',
    rating: 5,
    gameLink: '/games/torre/index.html',
    category: 'arcade',
    tagline: 'Solte os blocos na hora certa e erga o prédio.',
    isNew: true,
    latest: true, // leva mais recente: aparece primeiro em Novidades
  },
  // Fazenda: hub "Nem que a Vaca Tussa" (repositório hebercamara/Nem-que-a-Vaca-Tussa),
  // build web em public/games/fazenda. Jogos de grupo para um celular só.
  ...[
    {
      id: 'vaca',
      title: 'Nem que a Vaca Tussa!',
      image: '/games/fazenda/img/vaca-tossindo.webp',
      tagline: 'Chute números cada vez maiores e duvide de quem exagerou.',
      players: '2 a 12 jogadores',
      kind: 'Chute e blefe',
      accent: '#FF9F1C',
    },
    {
      id: 'maria',
      title: 'Maria vai com as Outras',
      image: '/games/fazenda/img/maria-logo.webp',
      tagline: 'Pense igual à maioria! Quem acompanha a boiada ganha feno.',
      players: '3 a 12 jogadores',
      kind: 'Pense igual',
      accent: '#6E9455',
    },
    {
      id: 'ovelha',
      title: 'Ovelha Negra',
      image: '/games/fazenda/img/ovelha-logo.webp',
      tagline: 'Fuja do óbvio! Só pontua quem der uma resposta que ninguém mais deu.',
      players: '3 a 12 jogadores',
      kind: 'Pense diferente',
      accent: '#3B3946',
    },
  ].map((g) => ({
    ...g,
    rating: 5,
    gameLink: `/games/fazenda/index.html?jogo=${g.id}`,
    category: 'grupo',
    farm: true,
    isNew: true,
  })),
];

export const FARM_GAMES = GAMES.filter((g) => g.farm);
export const SOLO_GAMES = GAMES.filter((g) => !g.farm);
// Novidades: a leva mais recente (latest) primeiro, depois os outros jogos marcados como novos
export const NEW_GAMES = [...SOLO_GAMES.filter((g) => g.isNew && g.latest), ...SOLO_GAMES.filter((g) => g.isNew && !g.latest)];

// Cada categoria usa um dos gradientes de seção do DESIGN.md
export const CATEGORIES = [
  { id: 'corrida', label: 'Corrida', gradient: 'bg-grad-blue' },
  { id: 'acao', label: 'Ação', gradient: 'bg-grad-rose' },
  { id: 'aventura', label: 'Aventura', gradient: 'bg-grad-teal' },
  { id: 'arcade', label: 'Arcade', gradient: 'bg-grad-olive' },
  { id: 'quebra-cabeca', label: 'Quebra-cabeça', gradient: 'bg-grad-green' },
  { id: 'tabuleiro', label: 'Tabuleiro', gradient: 'bg-grad-blue' },
  { id: 'multijogador', label: 'Multijogador', gradient: 'bg-grad-violet' },
  { id: 'grupo', label: 'Em grupo', gradient: 'bg-grad-olive' },
];

export const categoryLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? '';

export const RANKED_GAMES = [
  ['tetris', 'Tetris'],
  ['pacman', 'Pac-Man'],
  ['2048', '2048'],
  ['quebra-tijolos', 'Quebra-Tijolos'],
  ['nitro-mania', 'Nitro Mania'],
  ['fuga-do-sonic', 'A Fuga do Sonic'],
  ['arthur', 'Arthur'],
  ['termo', 'Termo'],
  ['sudoku', 'Sudoku'],
  ['cobrinha', 'Cobrinha'],
  ['hextris', 'Hextris'],
  ['torre', 'Torre'],
];
