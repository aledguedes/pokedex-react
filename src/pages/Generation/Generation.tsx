import { useEffect, useState } from 'react';

import { GenerationSidebar } from './GenerationSidebar/GenerationSidebar';

import { getPokemonGenerations } from '../../core/services/pokemons';

import type { IResult } from '../../core/types/pokemom-list.types';
import { GenerationContent } from './GenerationContent/GenerationContent';

interface IGenerationName {
  name: string;
  language: {
    name: string;
    url: string;
  };
}

interface IGenerationApi {
  id: number;
  pokemon_species: IResult[];
  main_region: {
    name: string;
    url: string;
  } | null;
  names: IGenerationName[];
}

export interface IGenerationData {
  id: number;
  total_species: number;
  pokemons: IResult[];
  main_region: string;
  region_url: string;
  name: string;
  legendary_pokemon: string[];
}

const legendaryByGeneration: Record<number, string[]> = {
  1: ['articuno', 'zapdos', 'moltres', 'mewtwo', 'mew'],
  2: ['raikou', 'entei', 'suicune', 'lugia', 'ho-oh', 'celebi'],
  3: [
    'regirock',
    'regice',
    'registeel',
    'latias',
    'latios',
    'kyogre',
    'groudon',
    'rayquaza',
    'jirachi',
    'deoxys',
  ],
  4: [
    'uxie',
    'mesprit',
    'azelf',
    'dialga',
    'palkia',
    'heatran',
    'regigigas',
    'giratina',
    'cresselia',
    'darkrai',
    'shaymin',
    'arceus',
  ],
  5: [
    'victini',
    'cobalion',
    'terrakion',
    'virizion',
    'tornadus',
    'thundurus',
    'reshiram',
    'zekrom',
    'landorus',
    'kyurem',
    'keldeo',
    'meloetta',
    'genesect',
  ],
  6: ['xerneas', 'yveltal', 'zygarde', 'diancie', 'hoopa', 'volcanion'],
  7: [
    'type-null',
    'silvally',
    'tapu-koko',
    'tapu-lele',
    'tapu-bulu',
    'tapu-fini',
    'cosmog',
    'cosmoem',
    'solgaleo',
    'lunala',
    'necrozma',
    'magearna',
    'marshadow',
    'zeraora',
  ],
  8: [
    'zacian',
    'zamazenta',
    'eternatus',
    'kubfu',
    'urshifu',
    'zarude',
    'regieleki',
    'regidrago',
    'glastrier',
    'spectrier',
    'calyrex',
    'enamorus',
  ],
  9: [
    'wo-chien',
    'chien-pao',
    'ting-lu',
    'chi-yu',
    'koraidon',
    'miraidon',
    'walking-wake',
    'iron-leaves',
    'ogerpon',
    'terapagos',
  ],
};

export function Component() {
  const [loading, setLoading] = useState(true);

  const [total_generations, setTotalGenerations] = useState(0);
  const [total_species, setTotalSpecies] = useState(0);

  const [generation, setGeneration] = useState<IGenerationData[]>([]);
  const [selectedGeneration, setSelectedGeneration] = useState(1);

  useEffect(() => {
    let active = true;

    async function loadGenerations() {
      try {
        setLoading(true);

        const result = await getPokemonGenerations();

        const resolvedByGeneration: IGenerationApi[] = await Promise.all(
          result.results.map(async (item: { url: string }) => {
            const response = await fetch(item.url);

            if (!response.ok) {
              throw new Error(`Erro ao buscar geração: ${item.url}`);
            }

            return response.json();
          }),
        );

        const data: IGenerationData[] = resolvedByGeneration.map((gen) => {
          const id = gen.id;

          return {
            id,
            total_species: gen.pokemon_species.length,
            pokemons: gen.pokemon_species,
            main_region: gen.main_region?.name || '',
            region_url: gen.main_region?.url || '',
            name: gen.names.find((item) => item.language.name === 'en')?.name || `Generation ${id}`,
            legendary_pokemon: legendaryByGeneration[id] || [],
          };
        });

        if (!active) return;

        setGeneration(data);
        setTotalGenerations(result.count);

        setTotalSpecies(data.reduce((acc, item) => acc + item.total_species, 0));

        if (data.length > 0) {
          setSelectedGeneration(data[0].id);
        }
      } catch (error) {
        console.error('Erro ao carregar gerações:', error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadGenerations();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-margin py-space-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <div className="lg:col-span-3">
          <GenerationSidebar
            generation={generation}
            total_generations={total_generations}
            total_species={total_species}
            loading={loading}
          />
        </div>

        <div className="lg:col-span-9 space-y-space-md">
          <GenerationContent
            generation={generation}
            total_generations={total_generations}
            total_species={total_species}
            loading={loading}
            selectedGeneration={selectedGeneration}
            onSelectGeneration={setSelectedGeneration}
          />
        </div>
      </div>
    </div>
  );
}
