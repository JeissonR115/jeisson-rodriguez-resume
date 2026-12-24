import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import './modal.scss';

export type ModalOptions = {
    title?: React.ReactNode;
    titleLabel?: string;
    closeLabel?: string;
    showClose?: boolean;
    closeOnOverlay?: boolean;
    closeOnEscape?: boolean;
    panelId?: string;
    variant?: 'default' | 'skill-detail';
};

type ModalProps = ModalOptions & {
    children: React.ReactNode;
    onClose: () => void;
    isOpen: boolean;
};

function Modal({
    children,
    onClose,
    isOpen,
    showClose = true,
    closeOnOverlay = true,
    closeOnEscape = true,
    title,
    titleLabel,
    closeLabel,
    panelId,
    variant = 'default',
}: ModalProps) {
    const panelRef = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(isOpen);
    const variantClass = variant === 'default' ? '' : `modal--${variant}`;
    const panelVariantClass =
        variant === 'default' ? '' : `modal__panel--${variant}`;
    const titleId = panelId && title ? `${panelId}-title` : undefined;

    // Mount/unmount con delay para animación de salida
    useEffect(() => {
        if (isOpen) {
            const frameId = requestAnimationFrame(() => setMounted(true));
            return () => cancelAnimationFrame(frameId);
        }

        const id = setTimeout(() => setMounted(false), 250);
        return () => clearTimeout(id);
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && closeOnEscape) {
                onClose();
                return;
            }

            if (e.key !== 'Tab') return;

            const panel = panelRef.current;
            if (!panel) return;

            const focusableElements = Array.from(
                panel.querySelectorAll<HTMLElement>(
                    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
                ),
            ).filter((element) => element.offsetParent !== null);
            const firstElement = focusableElements[0];
            const lastElement = focusableElements.at(-1);

            if (!firstElement || !lastElement) {
                e.preventDefault();
                panel.focus();
            } else if (
                e.shiftKey &&
                (document.activeElement === firstElement ||
                    document.activeElement === panel)
            ) {
                e.preventDefault();
                lastElement.focus();
            } else if (
                !e.shiftKey &&
                (document.activeElement === lastElement ||
                    document.activeElement === panel)
            ) {
                e.preventDefault();
                firstElement.focus();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose, closeOnEscape]);

    // Lock body scroll
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    useEffect(() => {
        if (isOpen && mounted) {
            const previouslyFocused =
                document.activeElement instanceof HTMLElement
                    ? document.activeElement
                    : null;
            panelRef.current?.focus();
            return () => {
                if (previouslyFocused?.isConnected) {
                    previouslyFocused.focus();
                }
            };
        }
    }, [isOpen, mounted]);

    // return después de todos los hooks
    if (!mounted) return null;

    return (
        <div
            className={`modal ${variantClass} ${isOpen ? 'modal--open' : ''}`}
            onClick={closeOnOverlay ? onClose : undefined}
            role="presentation"
        >
            <div
                ref={panelRef}
                id={panelId}
                className={`modal__panel ${panelVariantClass}`}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                aria-label={
                    titleId
                        ? undefined
                        : titleLabel ??
                          (typeof title === 'string' ? title : undefined)
                }
                tabIndex={-1}
            >
                {(showClose || title) && (
                    <div className="modal__header">
                        {title && (
                            <h2 id={titleId} className="modal__title">
                                {title}
                            </h2>
                        )}
                        {showClose && (
                            <button
                                type="button"
                                className="modal__close"
                                onClick={onClose}
                                aria-label={closeLabel ?? 'Close modal'}
                            >
                                <X size={18} />
                            </button>
                        )}
                    </div>
                )}
                <div className="modal__content">{children}</div>
            </div>
        </div>
    );
}

export default Modal;
