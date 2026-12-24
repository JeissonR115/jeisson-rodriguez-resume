import projectData from './projects.json';
import skillCatalog from './skillCatalog';
import type CareerRecordTypes from './careerRecordTypes';
import type ProjectRecordTypes from './projectRecordTypes';
import type SkillTypes from './skillTypes';

const { skillsById } = skillCatalog;
type SkillId = SkillTypes['SkillId'];
type ProjectId = SkillTypes['ProjectId'];
type SkillTranslationKey = SkillTypes['SkillTranslationKey'];
type LocalizedExample = CareerRecordTypes['LocalizedExample'];
type ProjectRecord = ProjectRecordTypes['ProjectRecord'];

type ProjectItem = Omit<
    (typeof projectData.items)[number],
    'id' | 'skillIds'
> &
    ProjectRecord;

function parseSkillIds(skillIds: string[], recordId: string): SkillId[] {
    return skillIds.map((skillId) => {
        const knownSkillId = [...skillsById.keys()].find(
            (id) => id === skillId,
        );
        if (!knownSkillId) {
            throw new Error(
                `Unknown skill ID in project ${recordId}: ${skillId}`,
            );
        }
        return knownSkillId;
    });
}

function parseExamples(
    value: unknown,
    skillIds: SkillId[],
    recordId: string,
): Record<string, LocalizedExample | null> {
    if (value === undefined) return {};
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        throw new Error(`Invalid examples in project ${recordId}`);
    }

    const examples: Record<string, LocalizedExample | null> = {};
    for (const [skillId, example] of Object.entries(value)) {
        const knownSkillId = skillIds.find((id) => id === skillId);
        if (!knownSkillId) {
            throw new Error(
                `Example references unrelated skill ${recordId}/${skillId}`,
            );
        }
        if (example === null) {
            examples[knownSkillId] = null;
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
        examples[knownSkillId] = { es: example.es, en: example.en };
    }
    return examples;
}

const projectIds = new Set<ProjectId>();
function registerProject(id: ProjectId) {
    if (projectIds.has(id)) {
        throw new Error(`Duplicate project ID: ${id}`);
    }
    projectIds.add(id);
}

const projects: ProjectItem[] = projectData.items.map((project) => {
    const skillIds = parseSkillIds(project.skillIds, project.id);
    const id = project.id as ProjectId;
    registerProject(id);
    const rawExamples: unknown =
        'examples' in project ? project.examples : undefined;
    return {
        ...project,
        id,
        skillIds,
        titleKey: `items.${project.id}.name` as SkillTranslationKey,
        examples: parseExamples(rawExamples, skillIds, project.id),
        kind: 'project',
    };
});

const siteSkillIds = parseSkillIds(
    projectData.site.skillIds,
    projectData.site.id,
);
registerProject(projectData.site.id as ProjectId);
const rawSiteExamples: unknown =
    'examples' in projectData.site ? projectData.site.examples : undefined;
const portfolioProject: ProjectRecord = {
    ...projectData.site,
    id: projectData.site.id as ProjectId,
    skillIds: siteSkillIds,
    titleKey: 'site.title',
    examples: parseExamples(
        rawSiteExamples,
        siteSkillIds,
        projectData.site.id,
    ),
    kind: 'site',
};

const projectRecords: ProjectRecord[] = [...projects, portfolioProject];

function getProjectExample(record: ProjectRecord, skillId: SkillId) {
    return record.examples[skillId] ?? null;
}

const projectCatalog = {
    projects,
    portfolioProject,
    projectRecords,
    getProjectExample,
};

export default projectCatalog;
