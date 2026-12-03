import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import type { IResult } from '../../core/types/pokemom-list.types';

type Props = {
  value: string;
  suggestions: IResult[];
  onChange: (pokemon: string) => void;
};

function getPokemonId(url: string): string {
  return url.split('/').filter(Boolean).pop() ?? '';
}

export function SearchAutocomplete({ value, suggestions = [], onChange }: Props) {
  const navigate = useNavigate();
  const [search, setSearch] = useState(value);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [previousValue, setPreviousValue] = useState(value);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  if (value !== previousValue) {
    setPreviousValue(value);
    setSearch(value);
    setHighlightedIndex(0);
    if (!value) {
      setIsOpen(false);
    }
  }

  const term = search.toLowerCase().replace('#', '').trim();

  const filteredSuggestions = suggestions
    .filter((pokemon) => {
      if (!pokemon?.name || !pokemon?.url) return false;
      if (!term) return true;

      const id = getPokemonId(pokemon.url);
      return pokemon.name.toLowerCase().includes(term) || id === term;
    })
    .slice(0, 8);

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

  function handleInputChange(nextValue: string) {
    setSearch(nextValue);
    setHighlightedIndex(0);
    setIsOpen(true);
    onChange(nextValue);
  }

  function handleSelect(pokemon: IResult) {
    const rawId = getPokemonId(pokemon.url);
    const id = Number(rawId);
    if (!Number.isInteger(id) || id < 1) return;

    setSearch(pokemon.name);
    setIsOpen(false);
    onChange(pokemon.name);

    const navState = {
      prev: id > 1 ? id - 1 : null,
      current: id,
      next: id + 1,
    };

    try {
      sessionStorage.setItem('pokemon_nav', JSON.stringify(navState));
    } catch {
      // Ignora falhas de acesso ao sessionStorage (ex.: modo privado restrito)
    }

    navigate(`/pokemon/${id}`);
  }

  function handleClear() {
    setSearch('');
    setHighlightedIndex(0);
    setIsOpen(false);
    onChange('');
    inputRef.current?.focus();
  }

  function handleToggleDropdown() {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        setHighlightedIndex(0);
        inputRef.current?.focus();
      }
      return next;
    });
  }

  const activeIndex =
    filteredSuggestions.length > 0
      ? Math.min(highlightedIndex, filteredSuggestions.length - 1)
      : -1;

  return (
    <div ref={containerRef} className="relative flex-1">
      {/* SELECT + AUTOCOMPLETE INPUT */}
      <div
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-owns="pokemon-autocomplete-listbox"
        className="flex items-center bg-surface-container-low rounded-lg px-space-md py-2.5 focus-within:bg-surface-container focus-within:ring-2 focus-within:ring-secondary transition-all"
      >
        <input
          ref={inputRef}
          id="search-input"
          type="text"
          role="searchbox"
          aria-autocomplete="list"
          aria-controls="pokemon-autocomplete-listbox"
          autoComplete="off"
          placeholder="Selecione ou busque por nome ou ID..."
          value={search}
          className="w-full bg-transparent font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none"
          onChange={(event) => handleInputChange(event.target.value)}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              if (!isOpen) {
                setIsOpen(true);
              } else if (filteredSuggestions.length > 0) {
                setHighlightedIndex((prev) =>
                  prev + 1 < filteredSuggestions.length ? prev + 1 : 0,
                );
              }
            } else if (event.key === 'ArrowUp') {
              event.preventDefault();
              if (!isOpen) {
                setIsOpen(true);
              } else if (filteredSuggestions.length > 0) {
                setHighlightedIndex((prev) =>
                  prev - 1 >= 0 ? prev - 1 : filteredSuggestions.length - 1,
                );
              }
            } else if (event.key === 'Escape') {
              setIsOpen(false);
            } else if (event.key === 'Enter' && isOpen && activeIndex >= 0) {
              event.preventDefault();
              handleSelect(filteredSuggestions[activeIndex]);
            }
          }}
        />

        {search && (
          <button
            type="button"
            aria-label="Limpar busca"
            onClick={handleClear}
            className="text-on-surface-variant hover:text-on-surface transition-colors ml-space-xs text-body-sm cursor-pointer"
          >
            Limpar
          </button>
        )}

        <button
          type="button"
          aria-label={isOpen ? 'Fechar lista de opções' : 'Abrir lista de opções'}
          onClick={handleToggleDropdown}
          className="text-on-surface-variant hover:text-on-surface transition-colors ml-space-xs flex items-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">
            {isOpen ? 'expand_less' : 'expand_more'}
          </span>
        </button>
      </div>

      {/* DROPDOWN DE OPÇÕES */}
      {isOpen && (
        <div
          id="pokemon-autocomplete-listbox"
          role="listbox"
          className="absolute z-50 top-full left-0 right-0 mt-2 rounded-xl border border-outline-variant bg-surface-container-low shadow-xl overflow-hidden"
        >
          {filteredSuggestions.length > 0 ? (
            <ul className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filteredSuggestions.map((pokemon, index) => {
                const id = getPokemonId(pokemon.url);
                const isSelected = pokemon.name.toLowerCase() === search.toLowerCase().trim();
                const isHighlighted = index === activeIndex;

                return (
                  <li key={`${id}-${pokemon.name}`} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onMouseEnter={() => setHighlightedIndex(index)}
                      onClick={() => handleSelect(pokemon)}
                      className={`w-full px-4 py-2.5 rounded-lg text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        isHighlighted
                          ? 'bg-surface-container text-on-surface font-semibold'
                          : 'text-on-surface hover:bg-surface-container/70'
                      }`}
                    >
                      <span className="capitalize">{pokemon.name}</span>
                      {id && (
                        <span className="font-mono-id text-mono-id text-outline">
                          #{id.padStart(3, '0')}
                        </span>
                      )}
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
