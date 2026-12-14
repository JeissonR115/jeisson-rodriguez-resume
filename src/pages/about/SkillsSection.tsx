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

export function SkillsSection() {
    const { t } = useTranslation('skills');

    const skillEntries = typedEntries(skillsData.technical) as [
        SkillCategoryId,
        SkillItem[],
    ][];
    type SoftSkillId = keyof SkillsT['soft']['items'];

    return (
        <section className="skills container">
            <h2>{t('title')}</h2>

            <h3>{t('technical.title')}</h3>
            <div className="skills__grid">
                {skillEntries.map(([category, items]) => (
                    <div key={String(category)} className="skills__group">
                        <h4>{t(`technical.categories.${category}`)}</h4>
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

            <h3>{t('soft.title')}</h3>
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
