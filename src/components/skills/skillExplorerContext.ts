import { createContext } from 'react';
import type SkillTypes from '@/data/skillTypes';
import type SkillOrigin from './SkillOrigin';

type SkillExplorerActions = {
    selectedSkillId: SkillTypes['SkillId'] | null;
    onSelect: (skillId: SkillTypes['SkillId'], origin?: SkillOrigin) => void;
};

const skillExplorerContext = createContext<SkillExplorerActions | null>(null);

export default skillExplorerContext;
