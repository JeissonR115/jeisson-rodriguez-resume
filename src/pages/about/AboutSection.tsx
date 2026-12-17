import { CodeSymbol, SectionDivider } from '@/components/decor';
import SkillText from '@/components/skills/SkillText';
import profile from '@/data/profile.json';
import type { AppResources } from '@/locales/types';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import './aboutSection.scss';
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
            </ul>{' '}
        </section>
    );
}
