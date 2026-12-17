import type CareerRecordTypes from '@/data/careerRecordTypes';
import type SkillCatalogTypes from '@/data/skillCatalogTypes';
import type ProjectRecordTypes from '@/data/projectRecordTypes';
import type ProfileCertificate from '@/data/profileCertificate';

type StudyProvenance = {
    record: CareerRecordTypes['CareerRecord'];
    certificates: ProfileCertificate[];
};

type SkillProvenance = {
    skill: SkillCatalogTypes['SkillRecord'];
    experiences: CareerRecordTypes['CareerRecord'][];
    studies: StudyProvenance[];
    projects: ProjectRecordTypes['ProjectRecord'][];
    certificates: ProfileCertificate[];
};

type SkillEvidence = 'professional' | 'academic' | 'training' | 'personal';

type SkillProvenanceTypes = {
    StudyProvenance: StudyProvenance;
    SkillProvenance: SkillProvenance;
    SkillEvidence: SkillEvidence;
};

export type { SkillProvenanceTypes as default };
