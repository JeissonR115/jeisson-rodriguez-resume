import skillCatalog from '@/data/skillCatalog';
import type SkillTypes from '@/data/skillTypes';
import { useTranslation } from 'react-i18next';
import skillDetailPanelId from './skillDetailPanelId';
import './skillGroups.scss';
import type SkillOrigin from './SkillOrigin';
import SkillIcon from './SkillIcon';

type SkillId = SkillTypes['SkillId'];
const { getSkillName, skillsById } = skillCatalog;

type SkillGroupsProps = {
    skillIds: SkillId[];
    origin: SkillOrigin;
    selectedSkillId: SkillId | null;
    onSelect: (skillId: SkillId, origin: SkillOrigin) => void;
    showIcons?: boolean;
    maxSkills?: number;
};

export function SkillGroups({
    skillIds,
    origin,
    selectedSkillId,
    onSelect,
    showIcons = false,
    maxSkills,
}: SkillGroupsProps) {
    const { t, i18n } = useTranslation('skills');
    const language = i18n.resolvedLanguage ?? i18n.language;
    const relatedSkills = skillIds
        .map((id) => skillsById.get(id))
        .filter((skill) => skill !== undefined);
    const displayedSkills =
        maxSkills === undefined
            ? relatedSkills
            : relatedSkills.slice(0, maxSkills);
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
                const groupSkills = displayedSkills.filter(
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
                                            (group.type === 'soft'
                                                ? ' skill-chip--soft'
                                                : '') +
                                            (isSelected
                                                ? ' skill-chip--active'
                                                : '')
                                        }
                                        title={label}
                                        aria-expanded={isSelected}
                                        aria-controls={skillDetailPanelId}
                                        onClick={() =>
                                            onSelect(skill.id, origin)
                                        }
                                    >
                                        {showIcons && (
                                            <SkillIcon skillId={skill.id} />
                                        )}{' '}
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
