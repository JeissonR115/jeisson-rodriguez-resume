import skillsData from '@/data/skills.json';
import Tag from '@/components/ui/tag';
import { typedEntries } from '@/helpers/typedEntries';
import type { AppResources } from '@/locales/types';
import { useTranslation } from 'react-i18next';
import './skillsSection.scss';

type SkillsT = AppResources['skills'];
type SkillCategoryId = keyof SkillsT['technical']['categories'];
type SkillEvidenceId = keyof SkillsT['technical']['evidence'];
type SkillItem = { name: string; evidence: SkillEvidenceId };

export function SkillsSection({ pageTitle = false }: { pageTitle?: boolean }) {
    const { t } = useTranslation('skills');
    const SectionHeading = pageTitle ? 'h1' : 'h2';
    const SubsectionHeading = pageTitle ? 'h2' : 'h3';
    const CategoryHeading = pageTitle ? 'h3' : 'h4';

    const skillEntries = typedEntries(skillsData.technical) as [
        SkillCategoryId,
        SkillItem[],
    ][];
    type SoftSkillId = keyof SkillsT['soft']['items'];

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
                            {items.map((skill) => (
                                <div key={skill.name} className="skills__item">
                                    <div className="skills__item-header">
                                        <span className="skills__item-name">
                                            {skill.name}
                                        </span>
                                        <span className="skills__item-evidence">
                                            {t(
                                                `technical.evidence.${skill.evidence}`,
                                            )}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <SubsectionHeading className="skills__section-title">
                {t('soft.title')}
            </SubsectionHeading>
            <div className="skills__tags">
                {skillsData.softSkills.map((skill) => (
                    <Tag
                        key={skill.id}
                        label={t(`soft.items.${skill.id as SoftSkillId}`)}
                    />
                ))}
            </div>
        </section>
    );
}
