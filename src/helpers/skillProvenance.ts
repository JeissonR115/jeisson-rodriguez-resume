import profile from '@/data/profile.json';
import careerRecords from '@/data/careerRecords';
import skillCatalog from '@/data/skillCatalog';
import projectCatalog from '@/data/projectCatalog';
import type SkillTypes from '@/data/skillTypes';
import type SkillProvenanceTypes from './skillProvenanceTypes';

type SkillId = SkillTypes['SkillId'];
type SkillProvenance = SkillProvenanceTypes['SkillProvenance'];
type SkillEvidence = SkillProvenanceTypes['SkillEvidence'];

function getSkillProvenance(skillId: SkillId): SkillProvenance | null {
    const skill = skillCatalog.skillsById.get(skillId);
    if (!skill) return null;

    const relatedExperiences = careerRecords.experiences.filter((experience) =>
        experience.skillIds.includes(skillId),
    );
    const relatedStudies = careerRecords.studies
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
    const relatedProjects = projectCatalog.projectRecords.filter((project) =>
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

function getSkillEvidence(provenance: SkillProvenance): SkillEvidence[] {
    const sources = new Set<SkillEvidence>();
    provenance.experiences.forEach((record) => sources.add(record.evidenceType));
    provenance.studies.forEach(({ record }) => sources.add(record.evidenceType));
    if (provenance.projects.length > 0) sources.add('personal');
    return [...sources];
}

const skillProvenance = { getSkillProvenance, getSkillEvidence };

export default skillProvenance;
