import { useEffect, useRef, useState } from 'react';
import type { IResult } from '../../core/types/pokemom-list.types';

type Props = {
  value: string;
  suggestions: IResult[];
  onChange: (pokemon: string) => void;
};

export function SearchAutocomplete({ value, suggestions = [], onChange }: Props) {
  const [search, setSearch] = useState(value);
  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const filteredSuggestions = suggestions
    .filter((pokemon) => {
      if (!pokemon?.name || !pokemon?.url) return false;

      const term = search.toLowerCase().replace('#', '').trim();
      const id = pokemon.url.split('/').filter(Boolean).pop();

      return pokemon.name.toLowerCase().includes(term) || id === term;
    })
    .slice(0, 6);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  function handleSelect(pokemon: IResult) {
    const id = pokemon.url.split('/').filter(Boolean).pop();

    setSearch(pokemon.name);
    setIsOpen(false);

    onChange(id ?? '');
  }

  function handleClear() {
    setSearch('');
    setIsOpen(false);
    onChange('');
  }

  return (
    <div ref={containerRef} className="relative flex-1">
      {/* INPUT */}
      <div className="flex items-center bg-surface-container-low rounded-lg px-space-md py-2.5 focus-within:bg-surface-container transition-colors">
        <input
          className="w-full bg-transparent font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none"
          id="search-input"
          placeholder="Buscar por nome ou ID..."
          type="text"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            if (search.trim()) setIsOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setIsOpen(false);
            }

            if (event.key === 'Enter' && filteredSuggestions.length > 0) {
              event.preventDefault();
              handleSelect(filteredSuggestions[0]);
            }
          }}
        />

        {search && (
          <button
            type="button"
            aria-label="Limpar busca"
            onClick={handleClear}
            className="text-on-surface-variant hover:text-on-surface transition-colors ml-space-xs"
          >
            Limpar
          </button>
        )}
      </div>

      {/* DROPDOWN */}
      {isOpen && search.trim() && (
        <div className="absolute z-50 top-full left-0 right-0 mt-2 rounded-xl border border-outline-variant bg-surface-container-low shadow-xl overflow-hidden">
          {filteredSuggestions.length > 0 ? (
            <ul className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filteredSuggestions.map((pokemon) => {
                const id = pokemon.url.split('/').filter(Boolean).pop() ?? '';

                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(pokemon)}
                      className="w-full px-4 py-3 rounded-lg text-left hover:bg-surface-container transition-colors text-on-surface capitalize"
                    >
                      {pokemon.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="p-4 text-center text-sm text-on-surface-variant">
              Nenhum Pokémon encontrado.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
