import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Modal from '@/components/ui/Modal';

export const SKILL_DETAIL_PANEL_ID = 'skill-detail-panel';

type SkillDetailPanelProps = {
    isOpen: boolean;
    title: string;
    closeLabel: string;
    onClose: () => void;
    children: ReactNode;
};

export function SkillDetailPanel({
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
            panelId={SKILL_DETAIL_PANEL_ID}
            variant="skill-detail"
        >
            <div className="skill-detail-panel">{children}</div>
        </Modal>,
        document.body,
    );
}
