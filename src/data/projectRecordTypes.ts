import type CareerRecordTypes from './careerRecordTypes';
import type SkillTypes from './skillTypes';

type ProjectRecord = {
    id: SkillTypes['ProjectId'];
    titleKey: SkillTypes['SkillTranslationKey'];
    skillIds: SkillTypes['SkillId'][];
    examples: Partial<
        Record<
            SkillTypes['SkillId'],
            CareerRecordTypes['LocalizedExample'] | null
        >
    >;
    kind: 'project' | 'site';
};

type ProjectRecordTypes = { ProjectRecord: ProjectRecord };

export type { ProjectRecordTypes as default };
