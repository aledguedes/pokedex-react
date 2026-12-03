interface LegendaryPokemonListProps {
  generationId: number;
  legendaryPokemon: string[];
}

export function LegendaryPokemonList({
  generationId,
  legendaryPokemon,
}: LegendaryPokemonListProps) {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-lg mb-space-lg shadow-sm">
      <div className="mb-space-md">
        <h3 className="font-headline-md text-headline-md text-on-surface">
          Pokémon lendários e míticos
        </h3>

        <p className="font-body-sm text-body-sm text-on-surface-variant">
          Criaturas especiais da geração {generationId}.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-space-md">
        {legendaryPokemon.map((pokemon) => (
          <div key={pokemon} className="rounded-xl bg-surface-container p-space-sm text-center">
            <span className="font-semibold capitalize">{pokemon.replaceAll('-', ' ')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
