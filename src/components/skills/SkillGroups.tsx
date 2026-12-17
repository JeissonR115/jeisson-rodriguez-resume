import { useTranslation } from 'react-i18next';
import { getSkillName, skillsById } from '@/data/skillCatalog';
import { SKILL_DETAIL_PANEL_ID } from './SkillDetailPanel';
import './skillGroups.scss';

export type SkillOrigin = {
    kind: 'experience' | 'education' | 'project';
    id: string;
};

type SkillGroupsProps = {
    skillIds: string[];
    origin: SkillOrigin;
    selectedSkillId: string | null;
    onSelect: (skillId: string, origin: SkillOrigin) => void;
};

export function SkillGroups({
    skillIds,
    origin,
    selectedSkillId,
    onSelect,
}: SkillGroupsProps) {
    const { t, i18n } = useTranslation('skills');
    const language = i18n.resolvedLanguage ?? i18n.language;
    const relatedSkills = skillIds
        .map((id) => skillsById.get(id))
        .filter((skill) => skill !== undefined);
    const groups = [
        {
            type: 'technical',
            label: t('groups.technical'),
        },
        {
            type: 'soft',
            label: t('groups.soft'),
        },
    ] as const;

    return (
        <div className="skill-groups">
            {groups.map((group) => {
                const groupSkills = relatedSkills.filter(
                    (skill) => skill.type === group.type,
                );
                if (groupSkills.length === 0) return null;

                return (
                    <div className="skill-groups__group" key={group.type}>
                        <span className="skill-groups__label">
                            {group.label}
                        </span>
                        <div className="skill-groups__list">
                            {groupSkills.map((skill) => {
                                const isSelected = selectedSkillId === skill.id;
                                const label = getSkillName(skill, language);
                                return (
                                    <button
                                        key={skill.id}
                                        type="button"
                                        className={
                                            'skill-chip' +
                                            (isSelected
                                                ? ' skill-chip--active'
                                                : '')
                                        }
                                        title={label}
                                        aria-expanded={isSelected}
                                        aria-controls={SKILL_DETAIL_PANEL_ID}
                                        onClick={() =>
                                            onSelect(skill.id, origin)
                                        }
                                    >
                                        {label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
