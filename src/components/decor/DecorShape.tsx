import { getDecorClassName, type DecorBaseProps } from './types';

export type DecorShapeVariant =
    | 'circle'
    | 'dotted-grid'
    | 'diagonal-lines'
    | 'geometric'
    | 'cube'
    | 'wireframe-sphere'
    | 'ring'
    | 'pyramid';

type DecorShapeProps = DecorBaseProps & {
    variant: DecorShapeVariant;
};

const cubeFaces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
const cubeFaceGlyphs: Record<(typeof cubeFaces)[number], string> = {
    front: '{}',
    back: '</>',
    right: '[]',
    left: 'JS',
    top: '//',
    bottom: '=>',
};
const sphereWires = ['equator', 'meridian', 'meridian-alt'];
const pyramidFaces = ['front', 'right', 'back', 'left'];

function renderShape(variant: DecorShapeVariant) {
    switch (variant) {
        case 'cube':
            return cubeFaces.map((face) => (
                <span
                    key={face}
                    className={`decor-shape__face decor-shape__face--${face}`}
                >
                    <span className="decor-shape__face-glyph">
                        {cubeFaceGlyphs[face]}
                    </span>
                </span>
            ));
        case 'wireframe-sphere':
            return sphereWires.map((wire) => (
                <span
                    key={wire}
                    className={`decor-shape__wire decor-shape__wire--${wire}`}
                />
            ));
        case 'ring':
            return (
                <>
                    <span className="decor-shape__ring decor-shape__ring--outer" />
                    <span className="decor-shape__ring decor-shape__ring--inner" />
                </>
            );
        case 'pyramid':
            return pyramidFaces.map((face) => (
                <span
                    key={face}
                    className={`decor-shape__pyramid-face decor-shape__pyramid-face--${face}`}
                />
            ));
        default:
            return <span className="decor-shape__plane" />;
    }
}

export function DecorShape({ variant, ...props }: DecorShapeProps) {
    return (
        <span
            aria-hidden="true"
            className={getDecorClassName(
                `decor-shape decor-shape--${variant}`,
                props,
            )}
        >
            <span
                className={`decor-shape__scene decor-shape__scene--${variant}`}
            >
                {renderShape(variant)}
            </span>
        </span>
    );
}
