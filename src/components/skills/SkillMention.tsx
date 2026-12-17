import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { SKILL_DETAIL_PANEL_ID } from './SkillDetailPanel';
import { useSkillExplorer } from './SkillExplorer';
import type { SkillOrigin } from './SkillGroups';
import { getSkillName, skillsById } from '@/data/skillCatalog';
import './skillMention.scss';

type SkillMentionProps = {
    skillId: string;
    origin?: SkillOrigin;
    children?: ReactNode;
    variant?: 'inline' | 'tag';
    tone?: 'default' | 'accent';
};

export function SkillMention({
    skillId,
    origin,
    children,
    variant = 'inline',
    tone = 'default',
}: SkillMentionProps) {
    const { i18n } = useTranslation();
    const { selectedSkillId, onSelect } = useSkillExplorer();
    const skill = skillsById.get(skillId);
    if (!skill) return <>{children}</>;

    const label = getSkillName(skill, i18n.resolvedLanguage ?? i18n.language);
    const selected = selectedSkillId === skillId;
    const className =
        `skill-mention skill-mention--${variant}` +
        (variant === 'tag' ? ` tag tag--${tone}` : '') +
        (selected ? ' skill-mention--active' : '');

    return (
        <button
            type="button"
            className={className}
            title={label}
            aria-label={label}
            aria-expanded={selected}
            aria-controls={SKILL_DETAIL_PANEL_ID}
            onClick={() => onSelect(skillId, origin)}
        >
            {children ?? label}
        </button>
    );
}
