import type SkillTypes from './skillTypes';

type SkillCatalogTypes = {
    SkillType: 'technical' | 'soft';
    SkillCategory: 'frontend' | 'backend' | 'databases' | 'vcs';
    SkillRecord: {
        id: SkillTypes['SkillId'];
        type: 'technical' | 'soft';
        name: { es: string; en: string };
        category?: 'frontend' | 'backend' | 'databases' | 'vcs';
        showInSkills?: boolean;
    };
};

export type { SkillCatalogTypes as default };
