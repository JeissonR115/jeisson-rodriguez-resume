import skillCatalog from '@/data/skillCatalog';
import type SkillCatalogTypes from '@/data/skillCatalogTypes';
import type { AppResources } from '@/locales/types';
import { useTranslation } from 'react-i18next';
import useSkillExplorer from '@/components/skills/useSkillExplorer';
import skillDetailPanelId from '@/components/skills/skillDetailPanelId';
import '@/components/skills/skillGroups.scss';
import './skillsSection.scss';
import skillProvenance from '@/helpers/skillProvenance';
import SkillIcon from '@/components/skills/SkillIcon';

const { getSkillName, skills } = skillCatalog;
const { getSkillEvidence, getSkillProvenance } = skillProvenance;

type SkillsT = AppResources['skills'];
type SkillCategoryId = keyof SkillsT['technical']['categories'];
type SkillEvidenceId = keyof SkillsT['technical']['evidence'];
type SkillCategory = SkillCatalogTypes['SkillCategory'];
type SkillRecord = SkillCatalogTypes['SkillRecord'];

export function SkillsSection({ pageTitle = false }: { pageTitle?: boolean }) {
    const { t, i18n } = useTranslation('skills');
    const SectionHeading = pageTitle ? 'h1' : 'h2';
    const SubsectionHeading = pageTitle ? 'h2' : 'h3';
    const CategoryHeading = pageTitle ? 'h3' : 'h4';

    const categories: SkillCategoryId[] = [
        'frontend',
        'backend',
        'databases',
        'vcs',
    ];
    const skillEntries = categories.map(
        (category): [SkillCategoryId, SkillRecord[]] => [
            category as SkillCategory,
            skills.filter(
                (skill) =>
                    skill.type === 'technical' &&
                    skill.category === category &&
                    skill.showInSkills === true,
            ),
        ],
    );
    const language = i18n.resolvedLanguage ?? i18n.language;
    const { selectedSkillId, onSelect } = useSkillExplorer();

    return (
        <section className="skills container">
            <SectionHeading>{t('title')}</SectionHeading>

            <SubsectionHeading className="skills__section-title">
                {t('technical.title')}
            </SubsectionHeading>
            <div className="skills__grid">
                {skillEntries.map(([category, items]) => (
                    <div key={String(category)} className="skills__group">
                        <CategoryHeading className="skills__group-title">
                            {t(`technical.categories.${category}`)}
                        </CategoryHeading>
                        <div className="skills__list">
                            {items.map((skill) => {
                                const label = getSkillName(skill, language);
                                const isSelected = selectedSkillId === skill.id;
                                return (
                                    <div
                                        key={skill.id}
                                        className="skills__item"
                                    >
                                        <div className="skills__item-header">
                                            <button
                                                type="button"
                                                className="skills__item-name"
                                                title={label}
                                                aria-expanded={isSelected}
                                                aria-controls={
                                                    skillDetailPanelId
                                                }
                                                onClick={() =>
                                                    onSelect(skill.id)
                                                }
                                            >
                                                <SkillIcon skillId={skill.id} />{' '}
                                                {label}
                                            </button>
                                            <span className="skills__item-evidence">
                                                {(() => {
                                                    const provenance =
                                                        getSkillProvenance(
                                                            skill.id,
                                                        );
                                                    return provenance
                                                        ? getSkillEvidence(
                                                              provenance,
                                                          )
                                                              .map((source) =>
                                                                  t(
                                                                      `technical.evidence.${source as SkillEvidenceId}`,
                                                                  ),
                                                              )
                                                              .join(' · ')
                                                        : '';
                                                })()}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            <SubsectionHeading className="skills__section-title">
                {t('soft.title')}
            </SubsectionHeading>
            <div className="skills__tags">
                {skills
                    .filter(
                        (skill) =>
                            skill.type === 'soft' &&
                            skill.showInSkills === true,
                    )
                    .map((skill) => {
                        const label = getSkillName(skill, language);
                        const isSelected = selectedSkillId === skill.id;
                        return (
                            <button
                                key={skill.id}
                                type="button"
                                className={
                                    'skill-chip' +
                                    ' skill-chip--soft' +
                                    (isSelected ? ' skill-chip--active' : '')
                                }
                                title={label}
                                aria-expanded={isSelected}
                                aria-controls={skillDetailPanelId}
                                onClick={() => onSelect(skill.id)}
                            >
                                {label}
                            </button>
                        );
                    })}
            </div>
        </section>
    );
}
