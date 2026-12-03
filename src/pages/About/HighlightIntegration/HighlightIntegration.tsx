interface HighlightIntegrationProps {
  engineeringHighlights: string[];
  apiSamplePayload: string;
}

export function HighlightIntegration({
  engineeringHighlights,
  apiSamplePayload,
}: HighlightIntegrationProps) {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-xl shadow-sm mb-space-xl">
      <div className="flex flex-col md:flex-row gap-space-xl items-center">
        <div className="w-full md:w-1/2">
          <div className="inline-flex items-center gap-space-xs font-mono-id text-mono-id text-secondary mb-space-xs">
            <span className="material-symbols-outlined text-[16px]">sync_alt</span>
            <span>CONSUMO DE API &amp; MODELAGEM</span>
          </div>

          <h2 className="font-headline-md text-headline-md text-on-surface mb-space-sm">
            Integração Prática com a PokéAPI REST
          </h2>

          <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
            A aplicação consome dados públicos da <strong>PokéAPI v2</strong> e adapta as respostas
            para o formato utilizado pelas telas, evitando que detalhes externos de payload espalhem
            lógica complexa pelos componentes de interface.
          </p>

          <ul className="space-y-space-sm">
            {engineeringHighlights.map((item) => (
              <li key={item} className="flex items-start gap-space-sm">
                <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">
                  check_circle
                </span>
                <span className="font-body-sm text-body-sm text-on-surface">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full md:w-1/2 bg-inverse-surface text-inverse-on-surface rounded-xl p-space-md shadow-inner overflow-hidden font-mono-stat text-mono-stat">
          <div className="flex items-center justify-between pb-space-xs mb-space-sm border-b border-white/10">
            <span className="text-body-sm text-white/60">GET /api/v2/pokemon/pikachu</span>
            <span className="px-2 py-0.5 rounded text-[11px] bg-secondary text-white uppercase font-bold">
              JSON
            </span>
          </div>
          <pre className="overflow-x-auto text-[13px] leading-relaxed text-emerald-400">
            <code>{apiSamplePayload}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
