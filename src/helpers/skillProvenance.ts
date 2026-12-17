import profile from '@/data/profile.json';
import { experiences, studies, type CareerRecord } from '@/data/careerRecords';
import { skillsById, type SkillRecord } from '@/data/skillCatalog';
import { projectRecords, type ProjectRecord } from '@/data/projectCatalog';

export type ProfileCertificate = (typeof profile.certifications)[number];

export type StudyProvenance = {
    record: CareerRecord;
    certificates: ProfileCertificate[];
};

export type SkillProvenance = {
    skill: SkillRecord;
    experiences: CareerRecord[];
    studies: StudyProvenance[];
    projects: ProjectRecord[];
    certificates: ProfileCertificate[];
};

export type SkillEvidence = 'professional' | 'academic' | 'training' | 'personal';

export function getSkillProvenance(skillId: string): SkillProvenance | null {
    const skill = skillsById.get(skillId);
    if (!skill) return null;

    const relatedExperiences = experiences.filter((experience) =>
        experience.skillIds.includes(skillId),
    );
    const relatedStudies = studies
        .filter((study) => study.skillIds.includes(skillId))
        .map((record) => {
            const linkedIds = new Set(record.certificateIds ?? []);
            return {
                record,
                certificates: profile.certifications.filter(({ id }) =>
                    linkedIds.has(id),
                ),
            };
        });
    const linkedCertificateIds = new Set(
        relatedStudies.flatMap(({ certificates }) =>
            certificates.map(({ id }) => id),
        ),
    );
    const certificates = profile.certifications.filter(({ id }) =>
        linkedCertificateIds.has(id),
    );
    const relatedProjects = projectRecords.filter((project) =>
        project.skillIds.includes(skillId),
    );

    return {
        skill,
        experiences: relatedExperiences,
        studies: relatedStudies,
        projects: relatedProjects,
        certificates,
    };
}

export function getSkillEvidence(provenance: SkillProvenance): SkillEvidence[] {
    const sources = new Set<SkillEvidence>();
    provenance.experiences.forEach((record) => sources.add(record.evidenceType));
    provenance.studies.forEach(({ record }) => sources.add(record.evidenceType));
    if (provenance.projects.length > 0) sources.add('personal');
    return [...sources];
}
