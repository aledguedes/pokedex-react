import type { IGenerationData } from '../Generation';

interface GenerationContentProps {
  generation: IGenerationData[];
  selectedGeneration: number;
  loading: boolean;
}

const regionMetadata: Record<
  number,
  {
    description: string;
    gyms: number;
    highlight: string;
    extra: string;
    image: string;
  }
> = {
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

export function GenerationContent({
  generation,
  selectedGeneration,
  loading,
}: GenerationContentProps) {
  if (loading) {
    return (
      <div className="p-space-lg rounded-xl bg-surface-container-lowest">
        Carregando informações das gerações...
      </div>
    );
  }

  const selected = generation.find((item) => item.id === selectedGeneration);

  if (!selected) {
    return (
      <div className="p-space-lg rounded-xl bg-surface-container-lowest">
        Nenhuma geração encontrada.
      </div>
    );
  }

  const metadata = regionMetadata[selected.id];

  const totalGenerations = generation.length;

  const totalSpecies = generation.reduce((acc, item) => acc + item.total_species, 0);

  return (
    <>
      {/* Header Section */}
      <div className="w-full max-w-7xl mx-auto px-margin pt-space-lg pb-space-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="space-y-space-xs max-w-2xl">
            <div className="flex items-center gap-space-xs text-primary font-mono-id text-mono-id tracking-wider uppercase">
              <span className="material-symbols-outlined text-[16px]">public</span>
              <span>EXPLORAÇÃO REGIONAL</span>
            </div>

            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Gerações Pokémon
            </h1>
          </div>

          <div className="flex items-center gap-space-md bg-surface-container-lowest p-space-sm rounded-xl shadow-sm self-start md:self-auto">
            <div className="px-space-sm text-center">
              <span className="block font-headline-sm text-headline-sm text-primary">
                {totalGenerations}
              </span>
              <span className="block font-label-sm text-label-sm text-on-surface-variant">
                Gerações
              </span>
            </div>

            <div className="w-px h-8 bg-surface-container-highest" />

            <div className="px-space-sm text-center">
              <span className="block font-headline-sm text-headline-sm text-on-surface">
                {totalSpecies}
              </span>
              <span className="block font-label-sm text-label-sm text-on-surface-variant">
                Espécies
              </span>
            </div>

            <div className="w-px h-8 bg-surface-container-highest" />

            <div className="px-space-sm text-center">
              <span className="block font-headline-sm text-headline-sm text-secondary">
                {28 + selected.id - 1}
              </span>
              <span className="block font-label-sm text-label-sm text-on-surface-variant">
                Anos
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Generation Section */}
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-sm">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-[24px]">dataset</span>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-bold"
                  id="active-gen-tag"
                >
                  GEN {['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'][selected.id - 1]}
                </span>

                <h2 className="font-title-md text-title-md text-on-surface" id="active-gen-title">
                  Exibindo Pokémon da {selected.name} ({selected.main_region})
                </h2>
              </div>

              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {selected.total_species} espécies introduzidas nesta geração.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Region Spotlight Section */}
      <div
        className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-lg mb-space-lg shadow-sm"
        id="region-spotlight"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-space-lg">
          <div className="space-y-space-xs max-w-xl z-10">
            <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary font-bold">
              <span className="material-symbols-outlined text-[16px]">stars</span>
              Destaque da Região de {selected.main_region}
            </span>

            <h3 className="font-headline-md text-headline-md text-on-surface tracking-tight">
              {metadata?.highlight || `Explore a região de ${selected.main_region}`}
            </h3>

            <p className="font-body-md text-body-md text-on-surface-variant">
              {metadata?.description ||
                `Conheça os Pokémon e as histórias da região de ${selected.main_region}.`}
            </p>

            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              <div className="px-3 py-1 rounded bg-surface-container font-mono-stat text-mono-stat text-on-surface font-semibold">
                {selected.total_species} Entradas
              </div>

              {metadata?.gyms !== undefined && (
                <div className="px-3 py-1 rounded bg-surface-container font-mono-stat text-mono-stat text-on-surface font-semibold">
                  {metadata.gyms} Ginásios
                </div>
              )}

              <div className="px-3 py-1 rounded bg-surface-container font-mono-stat text-mono-stat text-on-surface font-semibold">
                {metadata?.extra || `Geração ${selected.id}`}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-96 h-48 rounded-xl overflow-hidden relative shadow-inner">
            <img
              className="w-full h-full object-contain bg-surface-container"
              src={
                metadata?.image ||
                'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png'
              }
              alt={`Destaque da região de ${selected.main_region}`}
              loading="lazy"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 to-transparent flex items-end p-space-sm">
              <span className="text-on-primary font-label-sm text-label-sm font-semibold">
                Região de {selected.main_region}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Legendary Pokemon Section */}
      <div className="bg-surface-container-lowest rounded-xl p-space-lg mb-space-lg shadow-sm">
        <div className="mb-space-md">
          <h3 className="font-headline-md text-headline-md text-on-surface">
            Pokémon lendários e míticos
          </h3>

          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Criaturas especiais da geração {selected.id}.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-space-md">
          {selected.legendary_pokemon.map((pokemon: any) => (
            <div key={pokemon} className="rounded-xl bg-surface-container p-space-sm text-center">
              <span className="font-semibold capitalize">{pokemon.replaceAll('-', ' ')}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
