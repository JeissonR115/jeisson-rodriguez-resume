import educationData from './education.json';
import experienceData from './experiences.json';
import profile from './profile.json';
import { skillsById } from './skillCatalog';

export type LocalizedExample = { es: string; en: string };
export type CareerPeriod = { start: string; end: string } | null;
export type EvidenceType = 'professional' | 'academic' | 'training';

export type CareerRecord = {
    id: string;
    titleKey: string;
    org: string | null;
    period: CareerPeriod;
    skillIds: string[];
    examples: Record<string, LocalizedExample | null>;
    certificateIds?: string[];
    evidenceType: EvidenceType;
    completedAt?: string;
    credentialUrl?: string;
};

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

function parseCareerRecords(value: unknown, kind: string): CareerRecord[] {
    if (!Array.isArray(value)) {
        throw new Error(`${kind}.json must contain an array of records`);
    }

    const certificateIds = new Set(profile.certifications.map(({ id }) => id));
    const recordIds = new Set<string>();

    return value.map((item): CareerRecord => {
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
            !skillIds.every((skillId) => typeof skillId === 'string') ||
            (evidenceType !== 'professional' && evidenceType !== 'academic' && evidenceType !== 'training') ||
            (completedAt !== undefined && (typeof completedAt !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(completedAt))) ||
            (credentialUrl !== undefined && typeof credentialUrl !== 'string') ||
            (linkedIds !== undefined &&
                (!Array.isArray(linkedIds) ||
                    !linkedIds.every((certificateId) => typeof certificateId === 'string')))
        ) {
            throw new Error(`Invalid ${kind} record: ${String(id)}`);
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

        for (const skillId of skillIds) {
            if (!skillsById.has(skillId)) {
                throw new Error(`Unknown skill ID in ${kind} record ${id}: ${skillId}`);
            }
        }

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
            if (!skillIds.includes(skillId)) {
                throw new Error(`Example references unrelated skill ${id}/${skillId}`);
            }
            examples[skillId] = parseExample(example, id, skillId);
        }

        return {
            id,
            titleKey,
            org,
            period: parsePeriod(item.period, id),
            skillIds,
            examples,
            evidenceType,
            ...(completedAt === undefined ? {} : { completedAt }),
            ...(credentialUrl === undefined ? {} : { credentialUrl }),
            ...(linkedIds === undefined ? {} : { certificateIds: linkedCertificateIds }),
        };
    });
}

export const experiences = parseCareerRecords(experienceData, 'experiences');
export const studies = parseCareerRecords(educationData, 'education');

export function getCareerExample(record: CareerRecord, skillId: string) {
    return record.examples[skillId] ?? null;
}
