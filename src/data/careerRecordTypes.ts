import type SkillTypes from './skillTypes';

type LocalizedExample = { es: string; en: string };
type CareerPeriod = { start: string; end: string } | null;
type EvidenceType = 'professional' | 'academic' | 'training';
type CareerRecord<Id extends SkillTypes['CareerRecordId'] = SkillTypes['CareerRecordId']> = {
    id: Id;
    titleKey: SkillTypes['SkillTranslationKey'];
    org: string | null;
    period: CareerPeriod;
    skillIds: SkillTypes['SkillId'][];
    examples: Partial<
        Record<SkillTypes['SkillId'], LocalizedExample | null>
    >;
    certificateIds?: string[];
    evidenceType: EvidenceType;
    completedAt?: string;
    credentialUrl?: string;
};

type CareerRecordTypes = {
    LocalizedExample: LocalizedExample;
    CareerPeriod: CareerPeriod;
    EvidenceType: EvidenceType;
    CareerRecord: CareerRecord;
};

export type { CareerRecordTypes as default };
