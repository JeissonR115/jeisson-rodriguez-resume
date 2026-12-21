import type SkillTypes from '@/data/skillTypes';
import ICON_MAP from './iconMap';
import './skillIcon.scss';

type SkillIconProps = {
    skillId: SkillTypes['SkillId'];
};

function SkillIcon({ skillId }: SkillIconProps) {
    const Icon = ICON_MAP[skillId];
    if (!Icon) return null;

    return (
        <Icon
            className="technology-icon"
            size={16}
            color="currentColor"
            aria-hidden="true"
            focusable="false"
        />
    );
}

export default SkillIcon;
