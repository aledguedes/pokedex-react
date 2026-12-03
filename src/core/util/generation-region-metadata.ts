export interface IRegionMetadata {
  description: string;
  gyms: number;
  highlight: string;
  extra: string;
  image: string;
}

export const regionMetadata: Record<number, IRegionMetadata> = {
  1: {
    description:
      'Pallet Town, o laboratório do Professor Oak e os lendários pássaros Articuno, Zapdos e Moltres, além da misteriosa criatura Mewtwo.',
    gyms: 8,
    highlight: 'O Berço de Todos os Treinadores',
    extra: 'Liga Índigo',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png',
  },
  2: {
    description:
      'Explore Johto, descubra as Ruínas de Alph e encontre os lendários guardiões Raikou, Entei e Suicune.',
    gyms: 8,
    highlight: 'A Região das Tradições e Mistérios',
    extra: 'Liga Johto',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/250.png',
  },
  3: {
    description:
      'Uma região marcada por oceanos, vulcões e pela batalha lendária entre Groudon, Kyogre e Rayquaza.',
    gyms: 8,
    highlight: 'Entre Oceanos e Vulcões',
    extra: 'Liga Hoenn',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/384.png',
  },
  4: {
    description:
      'Sinnoh guarda antigas lendas sobre a criação do universo Pokémon, envolvendo Dialga, Palkia e Giratina.',
    gyms: 8,
    highlight: 'A Região das Lendas e da Criação',
    extra: 'Liga Sinnoh',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/483.png',
  },
  5: {
    description:
      'Unova apresenta uma nova Pokédex, grandes cidades e a lenda dos dragões Reshiram e Zekrom.',
    gyms: 8,
    highlight: 'Uma Nova Jornada',
    extra: 'Liga Unova',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/643.png',
  },
  6: {
    description: 'Kalos é conhecida por sua beleza, tradição e pela descoberta da Mega Evolução.',
    gyms: 8,
    highlight: 'A Beleza da Mega Evolução',
    extra: 'Liga Kalos',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/716.png',
  },
  7: {
    description:
      'Alola apresenta ilhas tropicais, desafios insulares e formas regionais de Pokémon.',
    gyms: 0,
    highlight: 'Uma Aventura Tropical',
    extra: 'Desafios Insulares',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/791.png',
  },
  8: {
    description:
      'Galar mistura tradição e tecnologia, com batalhas em grandes estádios e o fenômeno Dynamax.',
    gyms: 8,
    highlight: 'Onde as Batalhas São Espetáculos',
    extra: 'Liga Galar',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/888.png',
  },
  9: {
    description:
      'Paldea apresenta um mundo aberto, exploração livre e os mistérios dos Pokémon Paradoxo.',
    gyms: 8,
    highlight: 'Uma Nova Era de Exploração',
    extra: 'Liga Paldea',
    image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1007.png',
  },
};
