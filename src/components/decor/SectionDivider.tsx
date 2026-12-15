import { getDecorClassName, type DecorBaseProps } from './types';

export type SectionDividerVariant = 'braces' | 'section-tag' | 'comment';

type SectionDividerProps = DecorBaseProps & {
    variant: SectionDividerVariant;
};

const markers: Record<SectionDividerVariant, string> = {
    braces: '{ }',
    'section-tag': '<section>  </section>',
    comment: '// ─────',
};

export function SectionDivider({ variant, ...props }: SectionDividerProps) {
    return (
        <div
            aria-hidden="true"
            className={getDecorClassName('decor-divider', props)}
        >
            <span className="decor-divider__line" />
            <span className="decor-divider__marker">{markers[variant]}</span>
            <span className="decor-divider__line" />
        </div>
    );
}
