import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './carousel.scss';

type CarouselMedia =
    | { type: 'image'; src: string }
    | { type: 'video'; src: string };

type CarouselProps = {
    images: string[];
    videos: string[];
    alt: string;
    initialIndex?: number;
    currentIndex?: number;
    onCurrentIndexChange?: (index: number) => void;
    imageFit?: 'cover' | 'contain';
    controlsPlacement?: 'overlay' | 'side-rails';
};

function getYouTubeEmbedUrl(src: string) {
    let url: URL;
    try {
        url = new URL(src);
    } catch {
        return null;
    }

    let videoId: string | null = null;
    if (url.hostname === 'www.youtube.com' && url.pathname === '/watch') {
        videoId = url.searchParams.get('v');
    } else if (url.hostname === 'youtu.be') {
        videoId = url.pathname.slice(1);
    } else if (
        url.hostname === 'www.youtube-nocookie.com' &&
        url.pathname.startsWith('/embed/')
    ) {
        videoId = url.pathname.slice('/embed/'.length);
    }

    return videoId
        ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0`
        : null;
}

function Carousel({
    images,
    videos,
    alt,
    initialIndex = 0,
    currentIndex: controlledIndex,
    onCurrentIndexChange,
    imageFit = 'cover',
    controlsPlacement = 'overlay',
}: CarouselProps) {
    const { t } = useTranslation('projects');
    const [internalIndex, setInternalIndex] = useState(initialIndex);
    const current = controlledIndex ?? internalIndex;
    const media: CarouselMedia[] = [
        ...images.map((src): CarouselMedia => ({ type: 'image', src })),
        ...videos.map((src): CarouselMedia => ({ type: 'video', src })),
    ];
    const currentMedia = media[current];
    const youtubeEmbedUrl =
        currentMedia.type === 'video'
            ? getYouTubeEmbedUrl(currentMedia.src)
            : null;

    const goTo = (index: number) => {
        if (controlledIndex === undefined) setInternalIndex(index);
        onCurrentIndexChange?.(index);
    };
    const prev = () => goTo((current - 1 + media.length) % media.length);
    const next = () => goTo((current + 1) % media.length);

    return (
        <div
            className={`carousel ${currentMedia.type === 'video' ? 'carousel--video' : ''} ${imageFit === 'contain' ? 'carousel--contain' : ''} ${controlsPlacement === 'side-rails' ? 'carousel--side-rails' : ''}`}
        >
            <div className="carousel__track">
                {currentMedia.type === 'video' ? (
                    youtubeEmbedUrl ? (
                        <iframe
                            key={currentMedia.src}
                            src={youtubeEmbedUrl}
                            title={t('carousel.videoTitle', { project: alt })}
                            loading="lazy"
                            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                            className="carousel__video-frame"
                        />
                    ) : (
                        <video
                            key={currentMedia.src}
                            src={`${import.meta.env.BASE_URL}projects/${currentMedia.src}`}
                            controls
                            playsInline
                            preload="metadata"
                            aria-label={`${alt} ${current + 1}`}
                            className="carousel__video"
                        />
                    )
                ) : (
                    <img
                        key={currentMedia.src}
                        src={`${import.meta.env.BASE_URL}projects/${currentMedia.src}`}
                        alt={`${alt} ${current + 1}`}
                        className="carousel__img"
                    />
                )}
            </div>

            {media.length > 1 && (
                <>
                    <button
                        className="carousel__btn carousel__btn--prev"
                        onClick={prev}
                        aria-label={t('carousel.previous')}
                        type="button"
                    >
                        ‹
                    </button>
                    <button
                        className="carousel__btn carousel__btn--next"
                        onClick={next}
                        aria-label={t('carousel.next')}
                        type="button"
                    >
                        ›
                    </button>
                    <div className="carousel__dots">
                        {media.map((_, i) => (
                            <button
                                key={i}
                                className={`carousel__dot ${i === current ? 'carousel__dot--active' : ''}`}
                                onClick={() => goTo(i)}
                                aria-label={t('carousel.goToSlide', {
                                    current: i + 1,
                                    total: media.length,
                                })}
                                aria-current={
                                    i === current ? 'true' : undefined
                                }
                                type="button"
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default Carousel;
