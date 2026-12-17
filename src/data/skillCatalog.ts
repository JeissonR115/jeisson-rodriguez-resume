import skillData from './skills.json';

export type SkillType = 'technical' | 'soft';
export type SkillCategory = 'frontend' | 'backend' | 'databases' | 'vcs';

export type SkillRecord = {
    id: string;
    type: SkillType;
    name: { es: string; en: string };
    category?: SkillCategory;
    showInSkills?: boolean;
};

function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isSkillCategory(value: unknown): value is SkillCategory {
    return (
        value === 'frontend' ||
        value === 'backend' ||
        value === 'databases' ||
        value === 'vcs'
    );
}

function parseSkill(value: unknown): SkillRecord {
    if (!isObject(value) || !isObject(value.name)) {
        throw new Error('Invalid skill record in skills.json');
    }

    const { id, type, name, category, showInSkills } = value;
    if (
        typeof id !== 'string' ||
        (type !== 'technical' && type !== 'soft') ||
        typeof name.es !== 'string' ||
        typeof name.en !== 'string' ||
        (category !== undefined && !isSkillCategory(category)) ||
        (showInSkills !== undefined && typeof showInSkills !== 'boolean')
    ) {
        throw new Error(`Invalid skill record: ${String(id)}`);
    }

    return {
        id,
        type,
        name: { es: name.es, en: name.en },
        ...(category === undefined ? {} : { category }),
        ...(showInSkills === undefined ? {} : { showInSkills }),
    };
}

function parseSkillCatalog(value: unknown): SkillRecord[] {
    if (!Array.isArray(value)) {
        throw new Error('skills.json must contain an array of skill records');
    }

    const records = value.map(parseSkill);
    const ids = new Set<string>();

    for (const skill of records) {
        if (ids.has(skill.id)) {
            throw new Error(`Duplicate skill ID: ${skill.id}`);
        }
        ids.add(skill.id);
    }

    return records;
}

export const skills = parseSkillCatalog(skillData);
export const skillsById = new Map(skills.map((skill) => [skill.id, skill]));

export function getSkillName(skill: SkillRecord, language: string) {
    return language.toLowerCase().startsWith('es') ? skill.name.es : skill.name.en;
}
