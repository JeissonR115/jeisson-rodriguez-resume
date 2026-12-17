import type SkillCatalogTypes from './skillCatalogTypes';
import skillData from './skills.json';
import type SkillTypes from './skillTypes';

type SkillId = SkillTypes['SkillId'];
type SkillCategory = SkillCatalogTypes['SkillCategory'];
type SkillRecord = SkillCatalogTypes['SkillRecord'];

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

function isSkillId(value: string): value is SkillId {
    return Object.hasOwn(skillData, value);
}

function parseSkill(id: string, value: unknown): SkillRecord {
    if (!isObject(value) || !isObject(value.name)) {
        throw new Error('Invalid skill record in skills.json');
    }

    const { type, name, category, showInSkills } = value;
    if (
        !isSkillId(id) ||
        (type !== 'technical' && type !== 'soft') ||
        typeof name.es !== 'string' ||
        typeof name.en !== 'string' ||
        (category !== undefined && !isSkillCategory(category)) ||
        (showInSkills !== undefined && typeof showInSkills !== 'boolean')
    ) {
        throw new Error(`Invalid skill record: ${id}`);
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
    if (!isObject(value)) {
        throw new Error('skills.json must contain a record keyed by skill ID');
    }

    return Object.entries(value).map(([id, skill]) => parseSkill(id, skill));
}

const skills = parseSkillCatalog(skillData);
const skillsById = new Map(skills.map((skill) => [skill.id, skill]));

function getSkillName(skill: SkillRecord, language: string) {
    return language.toLowerCase().startsWith('es')
        ? skill.name.es
        : skill.name.en;
}

const skillCatalog = { getSkillName, skills, skillsById };

export default skillCatalog;
