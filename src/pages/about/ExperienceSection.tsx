import careerRecords from '@/data/careerRecords';
import useSkillExplorer from '@/components/skills/useSkillExplorer';
import { SkillGroups } from '@/components/skills/SkillGroups';
import type { AppResources } from '@/locales/types';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './experienceSection.scss';
import SkillText from '@/components/skills/SkillText';
import Button from '@/components/ui/button';

type ExperienceT = AppResources['experience'];
type ExperienceItemId = keyof ExperienceT['items'];
type ExperienceTitleKey = `items.${ExperienceItemId}.role`;

export function ExperienceSection({
    pageTitle = false,
}: {
    pageTitle?: boolean;
}) {
    const { t, i18n } = useTranslation('experience');
    const SectionHeading = pageTitle ? 'h1' : 'h2';
    const CompanyHeading = pageTitle ? 'h2' : 'h3';
    const WorksHeading = pageTitle ? 'h3' : 'h4';
    const language = i18n.resolvedLanguage ?? i18n.language;
    const location = useLocation();
    const { selectedSkillId, onSelect } = useSkillExplorer();
    const { experiences } = careerRecords;

    useEffect(() => {
        const entryId = new URLSearchParams(location.search).get('entry');
        if (!entryId) return;
        const target = document.getElementById(`experience-${entryId}`);
        target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target?.focus({ preventScroll: true });
    }, [location.search]);

    function formatMonth(value: string) {
        const [year, month] = value.split('-').map(Number);
        if (!year || !month) return value;
        return new Intl.DateTimeFormat(language, {
            month: 'short',
            year: 'numeric',
        }).format(new Date(year, month - 1, 1));
    }

    return (
        <section className="experience container">
            <SectionHeading>{t('title')}</SectionHeading>

            <div className="experience__timeline">
                {experiences.map((exp, i) => {
                    const expId = exp.id as ExperienceItemId;
                    const works = t(`items.${expId}.works`, {
                        returnObjects: true,
                    }) as string[];
                    return (
                        <div
                            key={exp.id}
                            id={`experience-${exp.id}`}
                            tabIndex={-1}
                            className="experience__item"
                        >
                            <span
                                className={
                                    'experience__marker' +
                                    (i === 0
                                        ? ' experience__marker--active'
                                        : '')
                                }
                            />
                            <div className="experience__card">
                                <div className="experience__header">
                                    {exp.org?.trim() && (
                                        <CompanyHeading>
                                            {exp.org}
                                        </CompanyHeading>
                                    )}
                                    {exp.period?.start?.trim() &&
                                        exp.period.end?.trim() && (
                                            <span className="experience__period">
                                                {formatMonth(exp.period.start)}{' '}
                                                — {formatMonth(exp.period.end)}
                                            </span>
                                        )}
                                </div>
                                <p className="experience__role">
                                    {t(exp.titleKey as ExperienceTitleKey)}
                                </p>
                                <p className="experience__description">
                                    <SkillText
                                        ns="experience"
                                        i18nKey={`items.${expId}.description`}
                                        origin={{
                                            kind: 'experience',
                                            id: exp.id,
                                        }}
                                    />
                                </p>
                                <WorksHeading className="experience__works-title">
                                    {t(`items.${expId}.worksTitle`)}
                                </WorksHeading>
                                <ul className="experience__works">
                                    {works.map((work, workIndex) => (
                                        <li key={work}>
                                            <SkillText
                                                ns="experience"
                                                i18nKey={`items.${expId}.works.${workIndex}`}
                                                origin={{
                                                    kind: 'experience',
                                                    id: exp.id,
                                                }}
                                            />
                                        </li>
                                    ))}
                                </ul>
                                <SkillGroups
                                    skillIds={exp.skillIds}
                                    origin={{
                                        kind: 'experience',
                                        id: exp.id,
                                    }}
                                    selectedSkillId={selectedSkillId}
                                    onSelect={onSelect}
                                    maxSkills={
                                        exp.org === 'Mectronics S.A.'
                                            ? 8
                                            : undefined
                                    }
                                />
                                {exp.id === 'ambidata-pia' && (
                                    <Button
                                        as="link"
                                        to="/projects?entry=ambidata-pia"
                                        variant="ghost"
                                        size="sm"
                                    >
                                        {t('actions.relatedProject')} →
                                    </Button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
