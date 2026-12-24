import { useEffect, useRef } from 'react';
import { CodeSymbol, type CodeSymbolVariant } from './CodeSymbol';
import { getDecorClassName, type DecorBaseProps } from './types';

export type DecorBackgroundVariant = 'dots' | 'grid' | 'mixed';

type DecorBackgroundProps = DecorBaseProps & {
    variant?: DecorBackgroundVariant;
    parallax?: boolean;
    symbols?: readonly CodeSymbolVariant[];
};

const defaultSymbols: readonly CodeSymbolVariant[] = [
    'braces',
    'paired-tags',
    'line-comment',
    'arrow',
];

export function DecorBackground({
    variant = 'dots',
    parallax = true,
    symbols = defaultSymbols,
    size = 'md',
    color = 'primary',
    animated = true,
}: DecorBackgroundProps) {
    const backgroundRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const background = backgroundRef.current;
        if (!background || !parallax || !animated) return;

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        );
        let frame: number | null = null;

        const setOffset = (offset: number) => {
            background.style.setProperty(
                '--decor-parallax-near',
                `${offset}px`,
            );
            background.style.setProperty(
                '--decor-parallax-far',
                `${offset * 0.45}px`,
            );
        };

        const updateOffset = () => {
            frame = null;
            if (reducedMotion.matches) {
                setOffset(0);
                return;
            }

            const { top, height } = background.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            const progress = (viewportHeight - top) / (viewportHeight + height);
            const centeredProgress = Math.max(
                -0.5,
                Math.min(0.5, progress - 0.5),
            );
            setOffset(centeredProgress * 24);
        };

        const scheduleUpdate = () => {
            if (frame !== null) return;
            frame = window.requestAnimationFrame(updateOffset);
        };

        const handleMotionChange = () => {
            if (reducedMotion.matches) {
                if (frame !== null) {
                    window.cancelAnimationFrame(frame);
                    frame = null;
                }
                setOffset(0);
                return;
            }

            scheduleUpdate();
        };

        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate, { passive: true });
        reducedMotion.addEventListener('change', handleMotionChange);
        scheduleUpdate();

        return () => {
            window.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleUpdate);
            reducedMotion.removeEventListener('change', handleMotionChange);
            if (frame !== null) window.cancelAnimationFrame(frame);
        };
    }, [animated, parallax]);

    return (
        <div
            ref={backgroundRef}
            aria-hidden="true"
            className={getDecorClassName(
                `decor-background decor-background--${variant}`,
                { size, color },
            )}
        >
            <span className="decor-background__symbols">
                {symbols.map((symbol, index) => (
                    <span
                        key={`${symbol}-${index}`}
                        className={`decor-background__symbol decor-background__symbol--${index % 4}`}
                    >
                        <CodeSymbol
                            variant={symbol}
                            size={size}
                            color={color}
                            animated={animated}
                        />
                    </span>
                ))}
            </span>
        </div>
    );
}
