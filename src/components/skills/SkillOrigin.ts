import type SkillTypes from '@/data/skillTypes';

type SkillOrigin =
    | { kind: 'experience'; id: SkillTypes['ExperienceId'] }
    | { kind: 'education'; id: SkillTypes['EducationId'] }
    | { kind: 'project'; id: SkillTypes['ProjectId'] };

export type { SkillOrigin as default };
