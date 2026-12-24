import Button from '@/components/ui/button';
import { resolveCvData, resolveCvLanguage } from '@/pages/cv/cvData';
import { useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import './cv.scss';

function formatDate(value: string | undefined, language: string) {
    if (!value) return '';
    const normalized = /^\d{4}-\d{2}$/.test(value) ? `${value}-01` : value;
    const date = new Date(`${normalized}T12:00:00Z`);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat(language === 'es' ? 'es-CO' : 'en-US', {
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(date);
}

const PORTFOLIO_URL = 'https://jeissonr115.github.io/jeisson-rodriguez-resume/';

const shortUrl = (url: string) =>
    url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const absoluteHref = (href: string) => new URL(href, PORTFOLIO_URL).href;

function CvModal() {
    const { i18n } = useTranslation('cv');
    const language = resolveCvLanguage(
        null,
        i18n.resolvedLanguage ?? i18n.language,
    );
    const data = useMemo(() => resolveCvData(language), [language]);
    const paperRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const hiddenForPrint: HTMLElement[] = [];
        const trimToOnePage = () => {
            const paper = paperRef.current;
            if (!paper || paper.scrollHeight <= paper.clientHeight) return;

            const lowerPriorityItems = Array.from(
                paper.querySelectorAll<HTMLElement>('[data-cv-priority]'),
            ).sort(
                (first, second) =>
                    Number(second.dataset.cvPriority) -
                    Number(first.dataset.cvPriority),
            );
            for (const item of lowerPriorityItems) {
                item.hidden = true;
                hiddenForPrint.push(item);
                if (paper.scrollHeight <= paper.clientHeight) return;
            }

            const lowerPrioritySections = Array.from(
                paper.querySelectorAll<HTMLElement>(
                    '[data-cv-section-priority]',
                ),
            ).sort(
                (first, second) =>
                    Number(second.dataset.cvSectionPriority) -
                    Number(first.dataset.cvSectionPriority),
            );
            for (const section of lowerPrioritySections) {
                section.hidden = true;
                hiddenForPrint.push(section);
                if (paper.scrollHeight <= paper.clientHeight) return;
            }
        };
        const restoreAfterPrint = () => {
            for (const element of hiddenForPrint) element.hidden = false;
            hiddenForPrint.length = 0;
        };

        window.addEventListener('beforeprint', trimToOnePage);
        window.addEventListener('afterprint', restoreAfterPrint);
        return () => {
            window.removeEventListener('beforeprint', trimToOnePage);
            window.removeEventListener('afterprint', restoreAfterPrint);
            restoreAfterPrint();
        };
    }, []);

    const period = (start?: string, end?: string) =>
        [formatDate(start, language), formatDate(end, language)]
            .filter(Boolean)
            .join(' – ');
    const socialLinks = data.social.links.filter((link) =>
        ['GitHub', 'LinkedIn'].includes(link.label),
    );

    const sectionContent: Record<string, React.ReactNode> = {
        summary: <p>{data.summary}</p>,
        competencies: (
            <ul className="cv-page__competencies">
                {data.competencies.map((skill) => (
                    <li
                        data-cv-priority={3 + skill.priority / 100}
                        key={skill.id}
                    >
                        {skill.name}
                    </li>
                ))}
            </ul>
        ),
        experience: (
            <div className="cv-page__entries">
                {data.experiences.map((experience) => (
                    <article
                        className="cv-page__entry"
                        data-cv-priority={1 + experience.priority}
                        key={experience.id}
                    >
                        <div className="cv-page__entry-head">
                            <h3>
                                {experience.role} · {experience.org}
                            </h3>
                            {experience.period && (
                                <span>
                                    {period(
                                        experience.period.start,
                                        experience.period.end,
                                    )}
                                </span>
                            )}
                        </div>
                        {experience.achievements.length > 0 && (
                            <ul>
                                {experience.achievements.map(
                                    (achievement, index) => (
                                        <li key={`${experience.id}-${index}`}>
                                            {achievement}
                                        </li>
                                    ),
                                )}
                            </ul>
                        )}
                    </article>
                ))}
            </div>
        ),
        projects: (
            <div className="cv-page__entries cv-page__projects">
                {data.projects.map((project) => (
                    <article
                        className="cv-page__entry"
                        data-cv-priority={2 + project.priority}
                        key={project.id}
                    >
                        <div className="cv-page__entry-head">
                            <h3>{project.name}</h3>
                            {project.href && (
                                <a
                                    href={absoluteHref(project.href)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {project.href}
                                </a>
                            )}
                        </div>
                        {project.role && <p>{project.role}</p>}
                    </article>
                ))}
            </div>
        ),
        education: (
            <div className="cv-page__entry">
                <div className="cv-page__entry-head">
                    <h3>
                        {data.education.name} · {data.education.org}
                    </h3>
                    <span>{data.diploma}</span>
                </div>
            </div>
        ),
        certificates: (
            <ul className="cv-page__certificates">
                {data.certificates.map((certificate) => (
                    <li
                        className={
                            certificate.featured
                                ? 'cv-page__certificate--featured'
                                : undefined
                        }
                        data-cv-priority={
                            certificate.featured
                                ? 0.2 + certificate.priority / 100
                                : 4 + certificate.priority / 100
                        }
                        key={certificate.id}
                    >
                        {certificate.href ? (
                            <a
                                href={absoluteHref(certificate.href)}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {certificate.name}
                            </a>
                        ) : (
                            certificate.name
                        )}
                        {certificate.issuer && <> · {certificate.issuer}</>}
                        {certificate.issuedAt && (
                            <> · {formatDate(certificate.issuedAt, language)}</>
                        )}
                    </li>
                ))}
            </ul>
        ),
        languages: (
            <ul className="cv-page__competencies cv-page__languages">
                {data.languages.map((item, index) => (
                    <li data-cv-priority={5 + index / 100} key={item.id}>
                        <strong>{item.name}</strong> · {item.level}
                    </li>
                ))}
            </ul>
        ),
    };

    return (
        <section className="cv-page" lang={language}>
            <div className="cv-page__toolbar">
                <Button type="button" onClick={() => window.print()}>
                    {data.printLabel}
                </Button>
            </div>
            <article className="cv-page__paper" ref={paperRef}>
                <header className="cv-page__header">
                    <h1>{data.profile.name}</h1>
                    <p className="cv-page__role">{data.role}</p>
                    <address className="cv-page__contact">
                        <a href={`mailto:${data.profile.email}`}>
                            {data.profile.email}
                        </a>
                        <span>{data.profile.location}</span>
                        {socialLinks.map((link) => (
                            <a
                                key={link.label}
                                href={absoluteHref(link.href)}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {link.label}: {shortUrl(link.href)}
                            </a>
                        ))}
                        <a href={absoluteHref(PORTFOLIO_URL)}>
                            {PORTFOLIO_URL}
                        </a>
                    </address>
                </header>
                {data.visibleSections.map((sectionId, index) => (
                    <section
                        className={`cv-page__section cv-page__section--${sectionId}`}
                        data-cv-section-priority={index}
                        key={sectionId}
                    >
                        <h2>
                            {
                                data.sectionTitles[
                                    sectionId as keyof typeof data.sectionTitles
                                ]
                            }
                        </h2>
                        {sectionContent[sectionId]}
                    </section>
                ))}
            </article>
        </section>
    );
}

export default CvModal;
