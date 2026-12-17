import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Modal from '@/components/ui/Modal';
import skillDetailPanelId from './skillDetailPanelId';

type SkillDetailPanelProps = {
    isOpen: boolean;
    title: string;
    closeLabel: string;
    onClose: () => void;
    children: ReactNode;
};

function SkillDetailPanel({
    isOpen,
    title,
    closeLabel,
    onClose,
    children,
}: SkillDetailPanelProps) {
    return createPortal(
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={title}
            closeLabel={closeLabel}
            panelId={skillDetailPanelId}
            variant="skill-detail"
        >
            <div className="skill-detail-panel">{children}</div>
        </Modal>,
        document.body,
    );
}

export default SkillDetailPanel;
