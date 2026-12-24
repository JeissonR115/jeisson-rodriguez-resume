import educationData from './education.json';
import experienceData from './experiences.json';
import en from '@/locales/en';
import profile from './profile.json';
import skillCatalog from './skillCatalog';
import type SkillTypes from './skillTypes';
import type CareerRecordTypes from './careerRecordTypes';

const { skillsById } = skillCatalog;

type SkillId = SkillTypes['SkillId'];
type CareerRecordId = SkillTypes['CareerRecordId'];
type SkillTranslationKey = SkillTypes['SkillTranslationKey'];

type CareerPeriod = CareerRecordTypes['CareerPeriod'];
type CareerRecord<Id extends CareerRecordId = CareerRecordId> = Omit<
    CareerRecordTypes['CareerRecord'],
    'id'
> & { id: Id };

function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parsePeriod(value: unknown, recordId: string): CareerPeriod {
    if (value === null) return null;
    if (
        !isObject(value) ||
        typeof value.start !== 'string' ||
        typeof value.end !== 'string'
    ) {
        throw new Error(`Invalid period in career record: ${recordId}`);
    }
    return { start: value.start, end: value.end };
}

function parseExample(value: unknown, recordId: string, skillId: string) {
    if (value === null) return null;
    if (
        !isObject(value) ||
        typeof value.es !== 'string' ||
        typeof value.en !== 'string'
    ) {
        throw new Error(`Invalid example for ${recordId}/${skillId}`);
    }
    return { es: value.es, en: value.en };
}

function parseCareerRecords<Id extends CareerRecordId>(
    value: unknown,
    kind: string,
    isRecordId: (id: string) => id is Id,
): CareerRecord<Id>[] {
    if (!Array.isArray(value)) {
        throw new Error(`${kind}.json must contain an array of records`);
    }

    const certificateIds = new Set(profile.certifications.map(({ id }) => id));
    const recordIds = new Set<string>();

    return value.map((item): CareerRecord<Id> => {
        if (!isObject(item) || !isObject(item.examples)) {
            throw new Error(`Invalid ${kind} record`);
        }

        const { id, titleKey, org, skillIds, certificateIds: linkedIds } = item;
        const evidenceType = item.evidenceType;
        const completedAt = item.completedAt;
        const credentialUrl = item.credentialUrl;
        if (
            typeof id !== 'string' ||
            typeof titleKey !== 'string' ||
            (typeof org !== 'string' && org !== null) ||
            !Array.isArray(skillIds) ||
            (evidenceType !== 'professional' && evidenceType !== 'academic' && evidenceType !== 'training') ||
            (completedAt !== undefined && (typeof completedAt !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(completedAt))) ||
            (credentialUrl !== undefined && typeof credentialUrl !== 'string') ||
            (linkedIds !== undefined &&
                (!Array.isArray(linkedIds) ||
                    !linkedIds.every((certificateId) => typeof certificateId === 'string')))
        ) {
            throw new Error(`Invalid ${kind} record: ${String(id)}`);
        }

        if (!isRecordId(id)) {
            throw new Error(`Unknown ${kind} record ID: ${id}`);
        }

        if ((completedAt === undefined) !== (credentialUrl === undefined)) {
            throw new Error(`Course date and credential URL must be provided together: ${String(id)}`);
        }
        if (credentialUrl !== undefined) {
            let parsedUrl: URL;
            try {
                parsedUrl = new URL(credentialUrl);
            } catch {
                throw new Error(`Invalid credential URL in career record: ${String(id)}`);
            }
            if (parsedUrl.protocol !== 'https:' || parsedUrl.hostname !== 'platzi.com') {
                throw new Error(`Credential URL must use HTTPS on platzi.com: ${String(id)}`);
            }
        }

        if (recordIds.has(id)) {
            throw new Error(`Duplicate ${kind} record ID: ${id}`);
        }
        recordIds.add(id);

        const typedSkillIds = skillIds.map((skillId): SkillId => {
            const skill =
                typeof skillId === 'string'
                    ? [...skillsById.values()].find(
                          ({ id: knownId }) => knownId === skillId,
                      )
                    : undefined;
            if (!skill) {
                throw new Error(
                    `Unknown skill ID in ${kind} record ${id}: ${String(skillId)}`,
                );
            }
            return skill.id;
        });

        const linkedCertificateIds = (linkedIds ?? []) as string[];
        for (const certificateId of linkedCertificateIds) {
            if (!certificateIds.has(certificateId)) {
                throw new Error(
                    `Unknown certificate ID in ${kind} record ${id}: ${certificateId}`,
                );
            }
        }

        const examples: CareerRecord['examples'] = {};
        for (const [skillId, example] of Object.entries(item.examples)) {
            const knownSkillId = typedSkillIds.find((id) => id === skillId);
            if (!knownSkillId) {
                throw new Error(`Example references unrelated skill ${id}/${skillId}`);
            }
            examples[knownSkillId] = parseExample(example, id, skillId);
        }

        return {
            id,
            titleKey: titleKey as SkillTranslationKey,
            org,
            period: parsePeriod(item.period, id),
            skillIds: typedSkillIds,
            examples,
            evidenceType,
            ...(completedAt === undefined ? {} : { completedAt }),
            ...(credentialUrl === undefined ? {} : { credentialUrl }),
            ...(linkedIds === undefined ? {} : { certificateIds: linkedCertificateIds }),
        };
    });
}

function isExperienceId(id: string): id is SkillTypes['ExperienceId'] {
    return Object.hasOwn(en.experience.items, id);
}

function isEducationId(id: string): id is SkillTypes['EducationId'] {
    return (
        Object.hasOwn(en.education.degrees, id) ||
        Object.hasOwn(en.education.studies, id) ||
        Object.hasOwn(en.education.certifications, id)
    );
}

const experiences = parseCareerRecords(
    experienceData,
    'experiences',
    isExperienceId,
);
const studies = parseCareerRecords(
    educationData,
    'education',
    isEducationId,
);

function getCareerExample(record: CareerRecord, skillId: SkillId) {
    return record.examples[skillId] ?? null;
}

const careerRecords = { experiences, studies, getCareerExample };

export default careerRecords;
