import skillData from './skills.json';
import type { AppResources } from '@/locales/types';
import type { ParseKeys } from 'i18next';

type SkillId = keyof typeof skillData;
type ExperienceId = keyof AppResources['experience']['items'];
type EducationId =
    | keyof AppResources['education']['degrees']
    | keyof AppResources['education']['studies']
    | keyof AppResources['education']['certifications'];
type ProjectId = keyof AppResources['projects']['items'] | 'portfolio-site';
type SkillTranslationKey =
    | ParseKeys<keyof AppResources>
    | `highlights.items.${number}`
    | `items.${ExperienceId}.works.${number}`
    | `items.${ProjectId}.description`
    | `items.${ProjectId}.role`;

type SkillTypes = {
    SkillId: SkillId;
    ExperienceId: ExperienceId;
    EducationId: EducationId;
    ProjectId: ProjectId;
    CareerRecordId: ExperienceId | EducationId;
    SkillTranslationKey: SkillTranslationKey;
};

export type { SkillTypes as default };
