import config from './cv.config.json';
import education from '@/data/education.json';
import experiences from '@/data/experiences.json';
import profile from '@/data/profile.json';
import projects from '@/data/projects.json';
import skills from '@/data/skills.json';
import social from '@/data/social.json';
import en from '@/locales/en';
import es from '@/locales/es';

export type CvLanguage = 'es' | 'en';
type CvSectionId = keyof typeof es.cv.sections;
const locales = { es, en } as const;
const supportedLanguages: CvLanguage[] = ['es', 'en'];
const sectionOrder: CvSectionId[] = [
    'summary',
    'competencies',
    'experience',
    'projects',
    'education',
    'certificates',
    'languages',
];
const visibleSections = sectionOrder;
const prioritizedSkills = Object.entries(skills).flatMap(([id, skill]) => {
    const priority = (skill as { priority?: number }).priority;
    return typeof priority === 'number' && Number.isFinite(priority)
        ? [{ id, skill, priority }]
        : [];
});

function requiredText(value: unknown, key: string, language: CvLanguage) {
    if (typeof value !== 'string' || !value.trim()) {
        throw new Error(
            `Missing translation "${key}" for locale "${language}".`,
        );
    }
    return value.replace(/<\/?[a-z][a-z\d-]*>/gi, '').trim();
}

function localeText(language: CvLanguage, key: string, value: unknown) {
    return requiredText(value, key, language);
}

function hasPriority<T>(item: T): item is T & { priority: number } {
    if (typeof item !== 'object' || item === null) return false;
    const priority = (item as { priority?: unknown }).priority;
    return typeof priority === 'number' && Number.isFinite(priority);
}

function validateCvConfig(candidateConfig: typeof config = config) {
    const { limits } = candidateConfig;
    if (
        !Number.isInteger(limits.competencies) ||
        limits.competencies < 1 ||
        limits.competencies > 12
    ) {
        throw new Error(
            'cv.config.json limits.competencies must be between 1 and 12.',
        );
    }
    if (
        !Number.isInteger(limits.certificates) ||
        limits.certificates < 1 ||
        limits.certificates > 5
    ) {
        throw new Error(
            'cv.config.json limits.certificates must be between 1 and 5.',
        );
    }

    for (const language of supportedLanguages) {
        const locale = locales[language];
        localeText(language, 'cv.role', locale.cv.role);
        localeText(language, 'cv.summary', locale.cv.summary);
        for (const sectionId of sectionOrder) {
            localeText(
                language,
                `cv.sections.${sectionId}`,
                locale.cv.sections[sectionId],
            );
        }
        localeText(
            language,
            'cv.education.diploma',
            locale.cv.education.diploma,
        );
        localeText(language, 'cv.actions.print', locale.cv.actions.print);

        for (const experience of experiences.filter(hasPriority)) {
            const translation =
                locale.experience.items[
                    experience.id as keyof typeof locale.experience.items
                ];
            localeText(
                language,
                `experience.items.${experience.id}.role`,
                translation?.role,
            );
            if (!Array.isArray(translation?.works)) {
                throw new Error(
                    `Missing translation "experience.items.${experience.id}.works" for locale "${language}".`,
                );
            }
            const achievementLimit =
                limits.experienceAchievements[
                    experience.id as keyof typeof limits.experienceAchievements
                ];
            if (!Number.isInteger(achievementLimit) || achievementLimit < 0) {
                throw new Error(
                    `Missing achievement limit for experience ID "${experience.id}" in cv.config.json.`,
                );
            }
            for (const [index, achievement] of translation.works
                .slice(0, achievementLimit)
                .entries()) {
                localeText(
                    language,
                    `experience.items.${experience.id}.works.${index}`,
                    achievement,
                );
            }
        }

        for (const project of projects.items.filter(hasPriority)) {
            const translation =
                locale.projects.items[
                    project.id as keyof typeof locale.projects.items
                ];
            localeText(
                language,
                `projects.items.${project.id}.name`,
                translation?.name,
            );
            localeText(
                language,
                `projects.items.${project.id}.role`,
                translation?.role,
            );
            if (!project.href)
                throw new Error(
                    `Project ID "${project.id}" has no source link.`,
                );
        }

        for (const { id, skill } of prioritizedSkills) {
            localeText(language, `skills.${id}.name`, skill.name[language]);
        }

        for (const certificate of profile.certifications.filter(hasPriority)) {
            const title =
                locale.education.certifications[
                    certificate.id as keyof typeof locale.education.certifications
                ]?.name;
            localeText(
                language,
                `education.certifications.${certificate.id}.name`,
                title,
            );
            if (
                !certificate.driveFileId &&
                !('credentialUrl' in certificate && certificate.credentialUrl)
            ) {
                throw new Error(
                    `Certificate ID "${certificate.id}" has no source credential link.`,
                );
            }
        }

        for (const degree of education.filter(hasPriority)) {
            const title =
                locale.education.degrees[
                    degree.id as keyof typeof locale.education.degrees
                ]?.degree;
            localeText(
                language,
                `education.degrees.${degree.id}.degree`,
                title,
            );
        }

        for (const languageRecord of profile.languages) {
            localeText(
                language,
                `education.languages.names.${languageRecord.id}`,
                locale.education.languages.names[
                    languageRecord.id as keyof typeof locale.education.languages.names
                ],
            );
            localeText(
                language,
                `education.languages.levels.${languageRecord.level}`,
                locale.education.languages.levels[
                    languageRecord.level as keyof typeof locale.education.languages.levels
                ],
            );
        }
    }
}

export function resolveCvLanguage(
    requested: string | null,
    current: string,
): CvLanguage {
    if (requested === null) {
        return supportedLanguages.includes(current as CvLanguage)
            ? (current as CvLanguage)
            : 'es';
    }
    if (!supportedLanguages.includes(requested as CvLanguage)) {
        throw new Error(
            `Unsupported CV language "${requested}". Use "es" or "en".`,
        );
    }
    return requested as CvLanguage;
}

export function resolveCvData(language: CvLanguage) {
    validateCvConfig();
    const locale = locales[language];
    const experiencesResolved = experiences
        .filter(hasPriority)
        .slice()
        .sort((a, b) => a.priority - b.priority)
        .map((experience) => {
            const translation =
                locale.experience.items[
                    experience.id as keyof typeof locale.experience.items
                ];
            const achievementLimit =
                config.limits.experienceAchievements[
                    experience.id as keyof typeof config.limits.experienceAchievements
                ];
            return {
                id: experience.id,
                priority: experience.priority,
                org: experience.org,
                period: experience.period,
                role: localeText(
                    language,
                    `experience.items.${experience.id}.role`,
                    translation.role,
                ),
                achievements: translation.works
                    .slice(0, achievementLimit)
                    .map((text, index) =>
                        localeText(
                            language,
                            `experience.items.${experience.id}.works.${index}`,
                            text,
                        ),
                    ),
            };
        });
    const projectsResolved = projects.items
        .filter(hasPriority)
        .slice()
        .sort((a, b) => a.priority - b.priority)
        .map((project) => {
            const translation =
                locale.projects.items[
                    project.id as keyof typeof locale.projects.items
                ];
            return {
                id: project.id,
                priority: project.priority,
                name: localeText(
                    language,
                    `projects.items.${project.id}.name`,
                    translation.name,
                ),
                role: localeText(
                    language,
                    `projects.items.${project.id}.role`,
                    translation.role,
                ),
                href: project.href,
            };
        });
    const competencies = prioritizedSkills
        .slice()
        .sort((a, b) => a.priority - b.priority)
        .slice(0, config.limits.competencies)
        .map(({ id, skill, priority }) => ({
            id,
            priority,
            name: skill.name[language],
        }));
    const certificates = profile.certifications
        .filter(hasPriority)
        .slice()
        .sort((a, b) => a.priority - b.priority)
        .slice(0, config.limits.certificates)
        .map((certificate) => {
            const title =
                locale.education.certifications[
                    certificate.id as keyof typeof locale.education.certifications
                ].name;
            return {
                id: certificate.id,
                priority: certificate.priority,
                featured:
                    'featured' in certificate && certificate.featured === true,
                name: localeText(
                    language,
                    `education.certifications.${certificate.id}.name`,
                    title,
                ),
                issuer: certificate.issuer,
                issuedAt: certificate.issuedAt,
                href: certificate.driveFileId
                    ? `https://drive.google.com/file/d/${certificate.driveFileId}/view`
                    : 'credentialUrl' in certificate &&
                        typeof certificate.credentialUrl === 'string'
                      ? certificate.credentialUrl
                      : undefined,
            };
        });
    const degreeRecord = education
        .filter(hasPriority)
        .sort((a, b) => a.priority - b.priority)[0];
    if (!degreeRecord)
        throw new Error(
            'No education record has a priority in src/data/education.json.',
        );
    const degreeName =
        locale.education.degrees[
            degreeRecord.id as keyof typeof locale.education.degrees
        ].degree;
    const languages = profile.languages.map((record) => ({
        id: record.id,
        name: locale.education.languages.names[
            record.id as keyof typeof locale.education.languages.names
        ],
        level: locale.education.languages.levels[
            record.level as keyof typeof locale.education.languages.levels
        ],
    }));

    return {
        language,
        profile,
        social,
        role: locale.cv.role,
        summary: locale.cv.summary,
        sectionTitles: locale.cv.sections,
        diploma: locale.cv.education.diploma,
        printLabel: locale.cv.actions.print,
        visibleSections: visibleSections.slice(),
        experiences: experiencesResolved,
        projects: projectsResolved,
        competencies,
        certificates,
        education: { name: degreeName, org: degreeRecord.org },
        languages,
    };
}
