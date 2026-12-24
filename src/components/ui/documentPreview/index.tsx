import Button from '@/components/ui/button';
import { useModal } from '@/services/modal/useModal';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './document-preview.scss';

export type PreviewDocument = {
    title: string | React.ReactElement;
    thumbnailUrl?: string;
    previewUrl: string;
    openUrl: string;
    downloadUrl: string;
    downloadFileName?: string;
};

const previewTimeoutMs = 20_000;

function DocumentViewer({ document }: { document: PreviewDocument }) {
    const { t } = useTranslation('education');
    const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
        'loading',
    );
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        if (status !== 'loading') return;

        const timeoutId = window.setTimeout(
            () => setStatus('error'),
            previewTimeoutMs,
        );
        return () => window.clearTimeout(timeoutId);
    }, [attempt, status]);

    const retry = () => {
        setStatus('loading');
        setAttempt((current) => current + 1);
    };

    return (
        <div className="document-viewer">
            <div className="document-viewer__frame">
                {status === 'loading' && (
                    <p className="document-viewer__state" role="status">
                        {t('documentPreview.loading')}
                    </p>
                )}
                {status === 'error' && (
                    <p className="document-viewer__state" role="alert">
                        {t('documentPreview.error')}
                    </p>
                )}
                <iframe
                    key={attempt}
                    src={document.previewUrl}
                    title={t('documentPreview.frameTitle', {
                        title:
                            typeof document.title === 'string'
                                ? document.title
                                : t('documentPreview.preview'),
                    })}
                    onLoad={() => setStatus('loaded')}
                    onError={() => setStatus('error')}
                />
            </div>

            <div className="document-viewer__actions">
                {status === 'error' && (
                    <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={retry}
                    >
                        {t('documentPreview.retry')}
                    </Button>
                )}
                <Button
                    as="a"
                    href={document.downloadUrl}
                    download={document.downloadFileName}
                    target={document.downloadFileName ? undefined : '_blank'}
                    rel={
                        document.downloadFileName
                            ? undefined
                            : 'noopener noreferrer'
                    }
                    variant="primary"
                    size="sm"
                >
                    {t('documentPreview.download')}
                </Button>
                <Button
                    as="a"
                    href={document.openUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                >
                    {t('documentPreview.open')}
                </Button>
            </div>
        </div>
    );
}

type DocumentPreviewProps =
    | {
          document: PreviewDocument;
          trigger: 'button';
          label: string;
      }
    | {
          document: PreviewDocument;
          trigger: 'thumbnail';
          label?: never;
      };

export function DocumentPreview({
    document,
    trigger,
    label,
}: DocumentPreviewProps) {
    const { openModal } = useModal();
    const { t } = useTranslation('education');
    const [thumbnailFailed, setThumbnailFailed] = useState(false);
    const openPreview = () => {
        openModal(<DocumentViewer document={document} />, {
            title: document.title,
            titleLabel:
                typeof document.title === 'string'
                    ? document.title
                    : t('documentPreview.preview'),
            panelId:
                typeof document.title !== 'string'
                    ? 'document-preview-modal'
                    : undefined,
            closeLabel: t('documentPreview.close'),
        });
    };

    if (trigger === 'button') {
        return (
            <Button
                type="button"
                onClick={openPreview}
                aria-haspopup="dialog"
                className="document-preview__button"
                size="md"
                variant="secondary"
            >
                {document.thumbnailUrl && (
                    <img
                        src={document.thumbnailUrl}
                        alt=""
                        loading="lazy"
                        decoding="async"
                    />
                )}
                {label}
            </Button>
        );
    }

    return (
        <button
            type="button"
            className="document-preview__trigger"
            onClick={openPreview}
            aria-label={t('documentPreview.previewButton', {
                title: document.title,
            })}
        >
            {thumbnailFailed || !document.thumbnailUrl ? (
                <span className="document-preview__fallback">PDF</span>
            ) : (
                <img
                    src={document.thumbnailUrl}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={() => setThumbnailFailed(true)}
                />
            )}
            <span
                className="document-preview__trigger-label"
                aria-hidden="true"
            >
                {t('documentPreview.preview')}
            </span>
        </button>
    );
}
