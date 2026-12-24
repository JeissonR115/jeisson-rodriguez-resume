import { getDecorClassName, type DecorBaseProps } from './types';

export type CodeSymbolVariant =
    | 'braces'
    | 'brackets'
    | 'angle-brackets'
    | 'paired-tags'
    | 'parentheses'
    | 'semicolon'
    | 'line-comment'
    | 'block-comment'
    | 'arrow';

type CodeSymbolProps = DecorBaseProps & {
    variant: CodeSymbolVariant;
};

const symbols: Record<CodeSymbolVariant, string> = {
    braces: '{ }',
    brackets: '[ ]',
    'angle-brackets': '< >',
    'paired-tags': '</>',
    parentheses: '( )',
    semicolon: ';',
    'line-comment': '//',
    'block-comment': '/* */',
    arrow: '=>',
};

export function CodeSymbol({ variant, ...props }: CodeSymbolProps) {
    return (
        <span
            aria-hidden="true"
            className={getDecorClassName('decor-symbol', props)}
        >
            {symbols[variant]}
        </span>
    );
}
