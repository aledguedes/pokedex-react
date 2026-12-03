import { getAboutProjectData } from '../../core/util/pokemon-data-about';
import { AboutTechnicalEvolution } from './AboutTechnicalEvolution/AboutTechnicalEvolution';
import { EngineerMetrics } from './EngineerMetrics/EngineerMetrics';
import { HighlightIntegration } from './HighlightIntegration/HighlightIntegration';
import { ProcessTransparency } from './ProcessTransparency/ProcessTransparency';
import { ProjectCredits } from './ProjectCredits/ProjectCredits';
import { SkillPillar } from './SkillPillar/SkillPillar';
import { TechnicalChallenges } from './TechnicalChallenges/TechnicalChallenges';
import { TrajectoryEvolution } from './TrajectoryEvolution/TrajectoryEvolution';

export function Component() {
  const {
    architectureLayers,
    projectVersions,
    engineeringMetrics,
    engineeringHighlights,
    skillPillars,
    tradeOffRows,
    apiSamplePayload,
  } = getAboutProjectData();

  return (
    <div className="flex flex-col w-full">
      <AboutTechnicalEvolution architectureLayers={architectureLayers} />

      <section className="max-w-7xl mx-auto px-margin py-space-xl w-full">
        <TrajectoryEvolution projectVersions={projectVersions} />
        <ProcessTransparency />
        <EngineerMetrics engineeringMetrics={engineeringMetrics} />
        <HighlightIntegration
          engineeringHighlights={engineeringHighlights}
          apiSamplePayload={apiSamplePayload}
        />
        <SkillPillar skillPillars={skillPillars} />
        <TechnicalChallenges tradeOffRows={tradeOffRows} />
        <ProjectCredits />
      </section>
    </div>
  );
}
