import skillCatalog from '@/data/skillCatalog';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import skillDetailPanelId from './skillDetailPanelId';
import useSkillExplorer from './useSkillExplorer';
import type SkillOrigin from './SkillOrigin';
import type SkillTypes from '@/data/skillTypes';
import SkillIcon from './SkillIcon';
import './skillMention.scss';

type SkillId = SkillTypes['SkillId'];
const { getSkillName, skillsById } = skillCatalog;

type SkillMentionProps = {
    skillId: SkillId;
    origin?: SkillOrigin;
    children?: ReactNode;
    variant?: 'inline' | 'tag';
    tone?: 'default' | 'accent';
    showIcon?: boolean;
};

export function SkillMention({
    skillId,
    origin,
    children,
    variant = 'inline',
    tone = 'default',
    showIcon = false,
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
        (variant === 'tag' && skill.type === 'soft'
            ? ' skill-mention--soft'
            : '') +
        (selected ? ' skill-mention--active' : '');

    return (
        <button
            type="button"
            className={className}
            title={label}
            aria-label={label}
            aria-expanded={selected}
            aria-controls={skillDetailPanelId}
            onClick={() => onSelect(skillId, origin)}
        >
            {showIcon && <SkillIcon skillId={skillId} />}
            {children ?? label}
        </button>
    );
}
