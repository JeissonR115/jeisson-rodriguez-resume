import { SkillGroups } from '@/components/skills/SkillGroups';
import SkillText from '@/components/skills/SkillText';
import useSkillExplorer from '@/components/skills/useSkillExplorer';
import { DocumentPreview } from '@/components/ui/documentPreview';
import Tag from '@/components/ui/tag';
import careerRecords from '@/data/careerRecords';
import profile from '@/data/profile.json';
import type { AppResources } from '@/locales/types';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import './educationSection.scss';

type EducationT = AppResources['education'];

type CertificationId = keyof EducationT['certifications'];
const featuredCertificationIds = [
    'its-javascript',
    'master-react',
    'javascript-react',
    'platzi-backend-java',
];
type LanguageNameId = keyof EducationT['languages']['names'];
type LanguageLevelId = keyof EducationT['languages']['levels'];
type StudyTitleKey =
    | `degrees.${keyof EducationT['degrees']}.degree`
    | `certifications.${CertificationId}.name`
    | `studies.${keyof EducationT['studies']}.title`;

function formatEducationDate(
    date: string,
    language: string,
    options: Intl.DateTimeFormatOptions,
) {
    const [year, month, day] = date.split('-').map(Number);
    if (!year) return date;
    if (!month) {
        return new Intl.DateTimeFormat(language, { year: 'numeric' }).format(
            new Date(year, 0, 1),
        );
    }
    return new Intl.DateTimeFormat(language, options).format(
        new Date(year, month - 1, day || 1),
    );
}

export function EducationSection({
    pageTitle = false,
}: {
    pageTitle?: boolean;
}) {
    const { t, i18n } = useTranslation('education');
    const SectionHeading = pageTitle ? 'h1' : 'h2';
    const DegreeHeading = pageTitle ? 'h2' : 'h3';
    const location = useLocation();
    const { selectedSkillId, onSelect } = useSkillExplorer();
    const { studies } = careerRecords;
    const [showAllCertificates, setShowAllCertificates] = useState(false);
    const degreeStudies = studies.filter(
        (study) => study.id === 'software-engineering',
    );
    const standaloneCourses = studies.filter(
        (study) =>
            study.id !== 'software-engineering' &&
            (study.certificateIds?.length ?? 0) === 0,
    );

    useEffect(() => {
        const entryId = new URLSearchParams(location.search).get('entry');
        if (!entryId) return;
        const target = document.getElementById(`education-${entryId}`);
        target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target?.focus({ preventScroll: true });
    }, [location.search]);

    return (
        <section className="education container">
            <SectionHeading>{t('title')}</SectionHeading>
            {degreeStudies.map((study) => (
                <div
                    key={study.id}
                    id={`education-${study.id}`}
                    tabIndex={-1}
                    className="education__item"
                >
                    <DegreeHeading>
                        <SkillText
                            ns="education"
                            i18nKey={study.titleKey as StudyTitleKey}
                            origin={{ kind: 'education', id: study.id }}
                        />
                    </DegreeHeading>
                    <p className="education__period">
                        {t('degrees.software-engineering.status')}
                    </p>
                    {study.org?.trim() && (
                        <p className="education__institution">{study.org}</p>
                    )}
                    {study.period?.start?.trim() &&
                        study.period.end?.trim() && (
                            <p className="education__period">
                                {formatEducationDate(
                                    study.period.start,
                                    i18n.language,
                                    { month: 'long', year: 'numeric' },
                                )}{' '}
                                —{' '}
                                {formatEducationDate(
                                    study.period.end,
                                    i18n.language,
                                    { month: 'long', year: 'numeric' },
                                )}
                            </p>
                        )}
                    <SkillGroups
                        skillIds={study.skillIds}
                        origin={{ kind: 'education', id: study.id }}
                        selectedSkillId={selectedSkillId}
                        onSelect={onSelect}
                        showIcons
                    />
                </div>
            ))}

            <h2>{t('certificationsTitle')}</h2>
            <div className="education__grid" id="education-certifications">
                {profile.certifications
                    .filter(
                        (cert) =>
                            showAllCertificates ||
                            featuredCertificationIds.includes(cert.id),
                    )
                    .map((cert) => {
                        const driveUrl = `https://drive.google.com/file/d/${cert.driveFileId}`;
                        const study = studies.find((item) =>
                            item.certificateIds?.includes(cert.id),
                        );

                        return (
                            <div
                                key={cert.id}
                                id={study ? `education-${study.id}` : undefined}
                                tabIndex={study ? -1 : undefined}
                                className="education__item"
                            >
                                {cert.driveFileId?.trim() && (
                                    <DocumentPreview
                                        trigger="thumbnail"
                                        document={{
                                            title: (
                                                <SkillText
                                                    ns="education"
                                                    i18nKey={`certifications.${cert.id as CertificationId}.name`}
                                                    origin={
                                                        study
                                                            ? {
                                                                  kind: 'education',
                                                                  id: study.id,
                                                              }
                                                            : undefined
                                                    }
                                                />
                                            ),
                                            thumbnailUrl: `${import.meta.env.BASE_URL}certificates/${cert.id}.png`,
                                            previewUrl: `${driveUrl}/preview`,
                                            openUrl: `${driveUrl}/view`,
                                            downloadUrl: `https://drive.google.com/uc?export=download&id=${cert.driveFileId}`,
                                        }}
                                    />
                                )}
                                <h3>
                                    <SkillText
                                        ns="education"
                                        i18nKey={`certifications.${cert.id as CertificationId}.name`}
                                        origin={
                                            study
                                                ? {
                                                      kind: 'education',
                                                      id: study.id,
                                                  }
                                                : undefined
                                        }
                                    />
                                </h3>
                                {cert.issuer?.trim() && (
                                    <p className="education__institution">
                                        {t('certificationLabels.issuer')}:{' '}
                                        {cert.issuer}
                                    </p>
                                )}
                                {'holder' in cert && cert.holder?.trim() && (
                                    <p className="education__institution">
                                        {t('certificationLabels.holder')}:{' '}
                                        {cert.holder}
                                    </p>
                                )}
                                {cert.issuedAt?.trim() && (
                                    <p className="education__period">
                                        {t('certificationLabels.date')}:{' '}
                                        {formatEducationDate(
                                            cert.issuedAt,
                                            i18n.language,
                                            {
                                                day: 'numeric',
                                                month: 'long',
                                                year: 'numeric',
                                            },
                                        )}
                                    </p>
                                )}
                                {study && (
                                    <SkillGroups
                                        skillIds={study.skillIds}
                                        origin={{
                                            kind: 'education',
                                            id: study.id,
                                        }}
                                        selectedSkillId={selectedSkillId}
                                        onSelect={onSelect}
                                        showIcons
                                    />
                                )}
                            </div>
                        );
                    })}
            </div>
            {profile.certifications.length > 4 && (
                <button
                    type="button"
                    className="education__more"
                    aria-expanded={showAllCertificates}
                    aria-controls="education-certifications"
                    onClick={() => setShowAllCertificates((shown) => !shown)}
                >
                    {t(
                        showAllCertificates
                            ? 'showFewerCertificates'
                            : 'showMoreCertificates',
                    )}
                </button>
            )}

            <h2>{t('coursesTitle')}</h2>
            <div className="education__grid">
                {standaloneCourses.map((study) => (
                    <div
                        key={`course-${study.id}`}
                        id={`education-${study.id}`}
                        tabIndex={-1}
                        className="education__item"
                    >
                        <h3>
                            <SkillText
                                ns="education"
                                i18nKey={study.titleKey as StudyTitleKey}
                                origin={{ kind: 'education', id: study.id }}
                            />
                        </h3>
                        {study.org?.trim() && (
                            <p className="education__institution">
                                {study.org}
                            </p>
                        )}
                        {study.period?.start?.trim() &&
                            study.period.end?.trim() && (
                                <p className="education__period">
                                    {formatEducationDate(
                                        study.period.start,
                                        i18n.language,
                                        { month: 'long', year: 'numeric' },
                                    )}{' '}
                                    —{' '}
                                    {formatEducationDate(
                                        study.period.end,
                                        i18n.language,
                                        { month: 'long', year: 'numeric' },
                                    )}
                                </p>
                            )}
                        {study.completedAt?.trim() && (
                            <p className="education__period">
                                {t('certificationLabels.date')}:{' '}
                                {formatEducationDate(
                                    study.completedAt,
                                    i18n.language,
                                    { month: 'long', year: 'numeric' },
                                )}
                            </p>
                        )}
                        {study.credentialUrl?.trim() && (
                            <p className="education__credential-link">
                                <a
                                    href={study.credentialUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {t('certificationLabels.openCourse')}
                                </a>
                            </p>
                        )}
                        <SkillGroups
                            skillIds={study.skillIds}
                            origin={{ kind: 'education', id: study.id }}
                            selectedSkillId={selectedSkillId}
                            onSelect={onSelect}
                            showIcons
                        />
                    </div>
                ))}
            </div>

            <h2>{t('languages.title')}</h2>
            <div className="education__languages">
                {profile.languages.map((lang) => (
                    <Tag
                        key={lang.id}
                        label={`${t(`languages.names.${lang.id as LanguageNameId}`)} — ${t(`languages.levels.${lang.level as LanguageLevelId}`)}`}
                        variant="accent"
                    />
                ))}
            </div>
        </section>
    );
}
