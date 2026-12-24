import { getDecorClassName, type DecorBaseProps } from './types';

export type ScoreDotsVariant = 'row' | 'cluster';

type ScoreDotsProps = DecorBaseProps & {
    variant?: ScoreDotsVariant;
};

export function ScoreDots({
    variant = 'row',
    size = 'sm',
    color = 'muted',
    animated = false,
}: ScoreDotsProps) {
    const dotCount = variant === 'cluster' ? 9 : 5;

    return (
        <span
            aria-hidden="true"
            className={getDecorClassName(`score-dots score-dots--${variant}`, {
                size,
                color,
                animated,
            })}
        >
            {Array.from({ length: dotCount }, (_, index) => (
                <span key={index} className="score-dots__dot" />
            ))}
        </span>
    );
}
