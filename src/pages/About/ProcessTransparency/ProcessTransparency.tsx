export function ProcessTransparency() {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-xl">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-space-xs font-mono-id text-mono-id text-primary mb-space-xs">
            <span className="material-symbols-outlined text-[16px]">psychology</span>
            <span>PROCESSO DE CONSTRUÇÃO &amp; TRANSPARÊNCIA</span>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface mb-space-sm">
            Design Prototipado com IA, Código 100% Manual
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Para acelerar a etapa visual e manter consistência estética, a concepção dos layouts foi
            feita utilizando o <strong>Google Stitch</strong>. Já toda a implementação —
            estruturação de pastas, componentes, tipagem, hooks e integração com a API — foi
            codificada <strong>100% manualmente</strong>, utilizando inteligência artificial apenas
            pontualmente como apoio para contextualizar conceitos novos do <strong>React 19</strong>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm w-full lg:w-auto shrink-0">
          <div className="bg-surface-container-low p-space-md rounded-xl max-w-xs">
            <div className="flex items-center gap-2 text-secondary font-title-md text-title-md mb-1">
              <span className="material-symbols-outlined text-[20px]">design_services</span>
              <span>UI / Protótipo</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Exploração visual e tokens gerados no Google Stitch como guia de interface.
            </p>
          </div>

          <div className="bg-surface-container-low p-space-md rounded-xl max-w-xs">
            <div className="flex items-center gap-2 text-primary font-title-md text-title-md mb-1">
              <span className="material-symbols-outlined text-[20px]">terminal</span>
              <span>Engenharia &amp; Código</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Lógica, estados e refatorações escritos à mão com IA apenas para consulta conceitual.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
