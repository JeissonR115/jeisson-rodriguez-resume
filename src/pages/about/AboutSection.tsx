import profile from '@/data/profile.json';
import { CodeSymbol, DecorShape, SectionDivider } from '@/components/decor';
import type { AppResources } from '@/locales/types';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './aboutSection.scss';
import { SkillText } from '@/components/skills/SkillText';
type AboutT = AppResources['about'];
type AboutSectionLinkId = keyof AboutT['sectionLinks']['items'];

const sectionRoutes: { id: AboutSectionLinkId; to: string }[] = [
    { id: 'experience', to: '/experience' },
    { id: 'education', to: '/education' },
    { id: 'skills', to: '/skills' },
];

export function AboutSection() {
    const { t } = useTranslation('about');
    const highlights = t('highlights.items', {
        returnObjects: true,
    }) as AboutT['highlights']['items'];
    const sectionLinks = t('sectionLinks.items', {
        returnObjects: true,
    }) as AboutT['sectionLinks']['items'];

    return (
        <section className="about container">
            <div className="about__hero">
                <div className="about__intro">
                    <span className="about__eyebrow">
                        <span className="about__eyebrow-line" />
                        {t('title')}
                    </span>

                    <h1 className="about__role">{t('role')}</h1>

                    {profile.available && (
                        <span className="about__available">
                            {t('available')}
                        </span>
                    )}

                    <p className="about__summary">
                        <SkillText ns="about" i18nKey="summary" />
                    </p>
                </div>

                <div className="about__visual" aria-hidden="true">
                    <svg
                        className="about__visual-background"
                        viewBox="0 0 420 340"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        focusable="false"
                    >
                        <ellipse
                            className="about__visual-shadow"
                            cx="210"
                            cy="304"
                            rx="142"
                            ry="17"
                        />
                        <circle
                            className="about__visual-halo"
                            cx="210"
                            cy="168"
                            r="124"
                        />
                        <path
                            className="about__visual-orbit"
                            d="M44 210c28-119 172-180 294-125 25 11 43 26 57 45"
                        />
                    </svg>

                    <div className="about__visual-cube-stage">
                        <div className="about__visual-cube">
                            <DecorShape
                                variant="cube"
                                size="lg"
                                color="primary"
                                animated
                            />
                        </div>
                    </div>

                    <svg
                        className="about__visual-foreground"
                        viewBox="0 0 420 340"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        focusable="false"
                    >
                        <g className="about__visual-window">
                            <rect
                                className="about__visual-panel"
                                x="31"
                                y="53"
                                width="144"
                                height="104"
                                rx="12"
                            />
                            <path
                                className="about__visual-panel-divider"
                                d="M31 83h144"
                            />
                            <circle
                                className="about__visual-dot"
                                cx="49"
                                cy="68"
                                r="3"
                            />
                            <circle
                                className="about__visual-dot"
                                cx="61"
                                cy="68"
                                r="3"
                            />
                            <circle
                                className="about__visual-dot"
                                cx="73"
                                cy="68"
                                r="3"
                            />
                            <text
                                className="about__visual-window-code"
                                x="48"
                                y="111"
                            >
                                {'<dev />'}
                            </text>
                            <path
                                className="about__visual-panel-line"
                                d="M49 130h48"
                            />
                            <path
                                className="about__visual-panel-line about__visual-panel-line--short"
                                d="M105 130h29"
                            />
                        </g>

                        <g className="about__visual-token">
                            <rect
                                className="about__visual-panel"
                                x="282"
                                y="211"
                                width="88"
                                height="50"
                                rx="10"
                            />
                            <text
                                className="about__visual-window-code"
                                x="326"
                                y="243"
                                textAnchor="middle"
                            >
                                {'01'}
                            </text>
                        </g>
                    </svg>
                </div>
            </div>

            <SectionDivider
                variant="braces"
                size="sm"
                color="muted"
                animated={false}
            />
            <h2 className="about__section-heading">
                <CodeSymbol variant="braces" size="sm" color="primary" />
                {t('highlights.title')}
            </h2>
            <ul className="about__highlights">
                {highlights.map((item, i) => (
                    <li key={item} className="about__highlight">
                        <span className="about__highlight-num">
                            {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="about__highlight-text">
                            <SkillText
                                ns="about"
                                i18nKey={`highlights.items.${i}`}
                            />
                        </span>
                    </li>
                ))}
            </ul>

            <SectionDivider
                variant="comment"
                size="sm"
                color="muted"
                animated={false}
            />
            <nav
                className="about__section-nav"
                aria-label={t('sectionLinks.title')}
            >
                <h2 className="about__section-nav-title">
                    <CodeSymbol
                        variant="paired-tags"
                        size="sm"
                        color="primary"
                    />
                    {t('sectionLinks.title')}
                </h2>
                <div className="about__section-grid">
                    {sectionRoutes.map(({ id, to }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className="about__section-card"
                        >
                            <span className="about__section-card-title">
                                {sectionLinks[id].title}
                            </span>
                            <span className="about__section-card-description">
                                {sectionLinks[id].description}
                            </span>
                            <span
                                className="about__section-card-arrow"
                                aria-hidden="true"
                            >
                                →
                            </span>
                        </NavLink>
                    ))}
                </div>
            </nav>
        </section>
    );
}
