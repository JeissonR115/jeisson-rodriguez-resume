import projectData from './projects.json';
import { skillsById } from './skillCatalog';
import type { LocalizedExample } from './careerRecords';

export type ProjectRecord = {
    id: string;
    titleKey: string;
    skillIds: string[];
    examples: Record<string, LocalizedExample | null>;
    kind: 'project' | 'site';
};

type ProjectItem = (typeof projectData.items)[number] & ProjectRecord;

function assertKnownSkills(skillIds: string[], recordId: string) {
    for (const skillId of skillIds) {
        if (!skillsById.has(skillId)) {
            throw new Error(
                `Unknown skill ID in project ${recordId}: ${skillId}`,
            );
        }
    }
}

function parseExamples(
    value: unknown,
    skillIds: string[],
    recordId: string,
): Record<string, LocalizedExample | null> {
    if (value === undefined) return {};
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        throw new Error(`Invalid examples in project ${recordId}`);
    }

    const examples: Record<string, LocalizedExample | null> = {};
    for (const [skillId, example] of Object.entries(value)) {
        if (!skillIds.includes(skillId)) {
            throw new Error(
                `Example references unrelated skill ${recordId}/${skillId}`,
            );
        }
        if (example === null) {
            examples[skillId] = null;
            continue;
        }
        if (
            typeof example !== 'object' ||
            example === null ||
            !('es' in example) ||
            !('en' in example) ||
            typeof example.es !== 'string' ||
            typeof example.en !== 'string'
        ) {
            throw new Error(
                `Invalid example for project ${recordId}/${skillId}`,
            );
        }
        examples[skillId] = { es: example.es, en: example.en };
    }
    return examples;
}

const projectIds = new Set<string>();
function registerProject(id: string, skillIds: string[]) {
    if (projectIds.has(id)) {
        throw new Error(`Duplicate project ID: ${id}`);
    }
    projectIds.add(id);
    assertKnownSkills(skillIds, id);
}

export const projects: ProjectItem[] = projectData.items.map((project) => {
    registerProject(project.id, project.skillIds);
    const rawExamples: unknown =
        'examples' in project ? project.examples : undefined;
    return {
        ...project,
        titleKey: `items.${project.id}.name`,
        examples: parseExamples(rawExamples, project.skillIds, project.id),
        kind: 'project',
    };
});

registerProject(projectData.site.id, projectData.site.skillIds);
const rawSiteExamples: unknown =
    'examples' in projectData.site ? projectData.site.examples : undefined;
export const portfolioProject: ProjectRecord = {
    ...projectData.site,
    examples: parseExamples(
        rawSiteExamples,
        projectData.site.skillIds,
        projectData.site.id,
    ),
    kind: 'site',
};

export const projectRecords: ProjectRecord[] = [...projects, portfolioProject];

export function getProjectExample(record: ProjectRecord, skillId: string) {
    return record.examples[skillId] ?? null;
}
