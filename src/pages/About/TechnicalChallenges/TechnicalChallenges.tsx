import type { ITradeOffRow } from '../../../core/types/about.types';

interface TechnicalChallengesProps {
  tradeOffRows: ITradeOffRow[];
}

export function TechnicalChallenges({ tradeOffRows }: TechnicalChallengesProps) {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
        <div>
          <span className="font-mono-id text-mono-id text-secondary uppercase">
            ENGENHARIA &amp; TRADE-OFFS
          </span>
          <h2 className="font-headline-md text-headline-md text-on-surface mt-1">
            Desafios Técnicos e Soluções Adotadas
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Visão direta de como os principais pontos da aplicação foram estruturados.
          </p>
        </div>
        <div className="flex items-center gap-space-xs px-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface font-label-sm text-label-sm self-start md:self-auto">
          <span className="material-symbols-outlined text-[16px] text-emerald-600">verified</span>
          Arquitetura Front-End
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
              <th className="py-3 px-4 rounded-l-lg">Área</th>
              <th className="py-3 px-4">Desafio</th>
              <th className="py-3 px-4">Abordagem Técnica</th>
              <th className="py-3 px-4 rounded-r-lg text-right">Foco</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container font-body-sm text-body-sm">
            {tradeOffRows.map((row) => (
              <tr key={row.area} className="hover:bg-surface-container-low/50 transition-colors">
                <td className="py-3 px-4 font-semibold text-on-surface">{row.area}</td>
                <td className="py-3 px-4 text-on-surface-variant">{row.challenge}</td>
                <td className="py-3 px-4 text-on-surface font-mono-stat text-[12px]">
                  {row.solution}
                </td>
                <td className="py-3 px-4 text-right">
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface text-[11px] font-bold">
                    {row.highlight}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
