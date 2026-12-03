import type { IEngineeringMetrics } from '../../../core/types/about.types';

interface EngineerMetricsProps {
  engineeringMetrics: IEngineeringMetrics[];
}

export function EngineerMetrics({ engineeringMetrics }: EngineerMetricsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter mb-space-xl">
      {engineeringMetrics.map((metric) => (
        <div
          key={metric.title}
          className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm hover:shadow-md transition-shadow"
        >
          <div
            className={`w-10 h-10 rounded-lg ${metric.iconBg} flex items-center justify-center mb-space-sm`}
          >
            <span className={`material-symbols-outlined ${metric.iconColor} text-[22px]`}>
              {metric.icon}
            </span>
          </div>
          <div
            className={`font-mono-stat text-[28px] leading-tight font-bold ${metric.valueColor} mb-1`}
          >
            {metric.value}
          </div>
          <div className="font-headline-sm text-headline-sm text-on-surface mb-1">
            {metric.title}
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">{metric.description}</p>
        </div>
      ))}
    </div>
  );
}
