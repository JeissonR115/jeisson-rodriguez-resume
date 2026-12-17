import { useContext } from 'react';
import skillExplorerContext from './skillExplorerContext';

function useSkillExplorer() {
    const context = useContext(skillExplorerContext);
    if (!context) {
        throw new Error(
            'useSkillExplorer must be used inside SkillExplorerProvider',
        );
    }
    return context;
}

export default useSkillExplorer;
