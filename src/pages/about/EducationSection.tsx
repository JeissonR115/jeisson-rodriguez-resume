import { DocumentPreview } from '@/components/ui/documentPreview';
import Tag from '@/components/ui/tag';
import profile from '@/data/profile.json';
import type { AppResources } from '@/locales/types';
import { useTranslation } from 'react-i18next';
import './educationSection.scss';

type EducationT = AppResources['education'];

type EducationDegreeId = keyof EducationT['degrees'];
type CertificationId = keyof EducationT['certifications'];
type LanguageNameId = keyof EducationT['languages']['names'];
type LanguageLevelId = keyof EducationT['languages']['levels'];

function formatEducationDate(
    date: string,
    language: string,
    options: Intl.DateTimeFormatOptions,
) {
    const [year, month, day] = date.split('-').map(Number);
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

    return (
        <section className="education container">
            <SectionHeading>{t('title')}</SectionHeading>
            {profile.education.map((edu) => (
                <div key={edu.id} className="education__item">
                    <DegreeHeading>
                        {t(`degrees.${edu.id as EducationDegreeId}.degree`)}
                    </DegreeHeading>
                    <p className="education__institution">{edu.institution}</p>
                    <p className="education__period">
                        {edu.start} —{' '}
                        {edu.end
                            ? formatEducationDate(edu.end, i18n.language, {
                                  month: 'long',
                                  year: 'numeric',
                              })
                            : t('present')}
                    </p>
                </div>
            ))}

            <h2>{t('certificationsTitle')}</h2>
            <div className="education__grid">
                {profile.certifications.map((cert) => {
                    const title = t(
                        `certifications.${cert.id as CertificationId}.name`,
                    );
                    const driveUrl = `https://drive.google.com/file/d/${cert.driveFileId}`;

                    return (
                        <div key={cert.id} className="education__item">
                            <DocumentPreview
                                trigger="thumbnail"
                                document={{
                                    title,
                                    thumbnailUrl: `${import.meta.env.BASE_URL}certificates/${cert.id}.png`,
                                    previewUrl: `${driveUrl}/preview`,
                                    openUrl: `${driveUrl}/view`,
                                    downloadUrl: `https://drive.google.com/uc?export=download&id=${cert.driveFileId}`,
                                }}
                            />
                            <h3>{title}</h3>
                            <p className="education__institution">
                                {t('certificationLabels.issuer')}: {cert.issuer}
                            </p>
                            {'holder' in cert && (
                                <p className="education__institution">
                                    {t('certificationLabels.holder')}:{' '}
                                    {cert.holder}
                                </p>
                            )}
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
                        </div>
                    );
                })}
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
