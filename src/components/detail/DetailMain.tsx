import type { Project } from "../../types/project";
import TechStackBadges from "./TechStackBadges";
import CommitTimeline from "./CommitTimeline";
import ContributorList from "./ContributorList";
import ReferenceFiles from "./ReferenceFiles";
import DeploymentBadges from "./DeploymentBadges";

export default function DetailMain({ project }: { project: Project }) {
  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="space-y-8">
        {/* Description */}
        {(project.description || project.claude_description) && (
          <div>
            <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              {project.claude_description || project.description}
            </p>
          </div>
        )}

        <TechStackBadges techs={project.tech_stack} />
        <CommitTimeline commits={project.recent_commits} />
        <ContributorList contributors={project.contributors} />
        <ReferenceFiles files={project.reference_files} />
        <DeploymentBadges deployment={project.deployment} />
      </div>
    </div>
  );
}
