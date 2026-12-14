import profile from '@/data/profile.json';
import Tag from '@/components/ui/tag';
import type { AppResources } from '@/locales/types';
import { useTranslation } from 'react-i18next';
import './educationSection.scss';

type EducationT = AppResources['education'];

type EducationDegreeId = keyof EducationT['degrees'];
type CertificationId = keyof EducationT['certifications'];
type LanguageNameId = keyof EducationT['languages']['names'];
type LanguageLevelId = keyof EducationT['languages']['levels'];

export function EducationSection() {
    const { t } = useTranslation('education');

    return (
        <section className="education container">
            <h2>{t('title')}</h2>
            {profile.education.map((edu) => (
                <div key={edu.id} className="education__item">
                    <h3>
                        {t(`degrees.${edu.id as EducationDegreeId}.degree`)}
                    </h3>
                    <p className="education__institution">{edu.institution}</p>
                    <p className="education__period">
                        {edu.start} — {edu.end ?? t('present')}
                    </p>
                </div>
            ))}

            <h2>{t('certificationsTitle')}</h2>
            <div className="education__grid">
                {profile.certifications.map((cert) => (
                    <div key={cert.id} className="education__item">
                        <h3>
                            {cert.url ? (
                                <a
                                    href={cert.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {t(
                                        `certifications.${cert.id as CertificationId}.name`,
                                    )}
                                </a>
                            ) : (
                                t(
                                    `certifications.${cert.id as CertificationId}.name`,
                                )
                            )}
                        </h3>
                        <p className="education__institution">
                            {t('certificationLabels.issuer')}:{' '}
                            {t(
                                `certifications.${cert.id as CertificationId}.issuer`,
                            )}
                        </p>
                        <p className="education__period">
                            {t('certificationLabels.date')}:{' '}
                            {t(
                                `certifications.${cert.id as CertificationId}.date`,
                            )}
                        </p>
                        {!cert.url && (
                            <p className="education__period">
                                {t('certificationLabels.link')}:{' '}
                                {t('certificationLabels.linkPending')}
                            </p>
                        )}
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
