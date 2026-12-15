export type DecorSize = 'sm' | 'md' | 'lg';
export type DecorColor = 'primary' | 'primary-light' | 'text' | 'muted';

export type DecorBaseProps = {
    size?: DecorSize;
    color?: DecorColor;
    animated?: boolean;
};

export function getDecorClassName(
    componentClass: string,
    { size = 'md', color = 'primary', animated = false }: DecorBaseProps,
): string {
    return [
        'decor-element',
        `decor-element--size-${size}`,
        `decor-element--color-${color}`,
        animated && 'decor-element--animated',
        componentClass,
    ]
        .filter(Boolean)
        .join(' ');
}
