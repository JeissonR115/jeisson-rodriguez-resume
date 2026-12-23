import Button from '@/components/ui/button';
import Carousel from '@/components/ui/carousel';
import { SkillMention } from '@/components/skills/SkillMention';
import SkillText from '@/components/skills/SkillText';
import { CodeSymbol, ScoreDots, SectionDivider } from '@/components/decor';
import projectsData from '@/data/projects.json';
import projectCatalog from '@/data/projectCatalog';
import type { AppResources } from '@/locales/types';
import { useModal } from '@/services/modal/useModal';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import './projects.scss';

type ProjectsT = AppResources['projects'];
type ProjectId = keyof ProjectsT['items'];
type ProjectActionKey = `actions.${keyof ProjectsT['actions']}`;

function Projects() {
    const { t } = useTranslation('projects');
    const { projects } = projectCatalog;
    const { openModal } = useModal();
    const [carouselIndexes, setCarouselIndexes] = useState<
        Record<string, number>
    >({});
    const location = useLocation();

    useEffect(() => {
        const entryId = new URLSearchParams(location.search).get('entry');
        if (!entryId) return;
        const target = document.getElementById(`project-${entryId}`);
        target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target?.focus({ preventScroll: true });
    }, [location.search]);

    return (
        <section className="projects container">
            <header className="projects__head">
                <div>
                    <span className="projects__eyebrow">
                        <span className="projects__eyebrow-line" />
                        {t('eyebrow')}
                    </span>
                    <h1 className="projects__title">
                        <CodeSymbol variant="paired-tags" size="sm" />
                        {t('title')}
                    </h1>
                </div>
                <span className="projects__count">
                    {String(projects.length).padStart(2, '0')} {t('countLabel')}
                </span>
            </header>

            <div className="projects__grid">
                {projects.map((project, i) => {
                    const pid = project.id as ProjectId;
                    const name = t(`items.${pid}.name`);
                    const index = String(i + 1).padStart(2, '0');
                    const hasMedia =
                        project.images.length > 0 || project.videos.length > 0;
                    const currentSlide = carouselIndexes[project.id] ?? 0;
                    const updateCurrentSlide = (slide: number) => {
                        setCarouselIndexes((indexes) => ({
                            ...indexes,
                            [project.id]: slide,
                        }));
                    };

                    return (
                        <article
                            key={project.id}
                            id={`project-${project.id}`}
                            className="projects__card"
                            tabIndex={-1}
                        >
                            <div className="projects__media">
                                {hasMedia ? (
                                    <Carousel
                                        images={project.images}
                                        videos={project.videos}
                                        alt={name}
                                        imageFit={
                                            project.id === 'open-garage-flow'
                                                ? 'contain'
                                                : 'cover'
                                        }
                                        controlsPlacement={
                                            project.id === 'open-garage-flow'
                                                ? 'side-rails'
                                                : 'overlay'
                                        }
                                        currentIndex={currentSlide}
                                        onCurrentIndexChange={
                                            updateCurrentSlide
                                        }
                                    />
                                ) : (
                                    <div
                                        className="projects__cover"
                                        aria-hidden
                                    >
                                        <span className="projects__cover-file">
                                            {project.id}
                                        </span>
                                        <span className="projects__cover-glyph">
                                            &lt;/&gt;
                                        </span>
                                    </div>
                                )}
                                {hasMedia ? (
                                    <button
                                        type="button"
                                        className="projects__card-decoration"
                                        aria-label={t('actions.expandGallery', {
                                            project: name,
                                        })}
                                        onClick={() =>
                                            openModal(
                                                <div className="projects__gallery-modal">
                                                    <Carousel
                                                        images={project.images}
                                                        videos={project.videos}
                                                        alt={name}
                                                        imageFit={
                                                            project.id ===
                                                            'open-garage-flow'
                                                                ? 'contain'
                                                                : 'cover'
                                                        }
                                                        controlsPlacement={
                                                            project.id ===
                                                            'open-garage-flow'
                                                                ? 'side-rails'
                                                                : 'overlay'
                                                        }
                                                        initialIndex={
                                                            currentSlide
                                                        }
                                                        onCurrentIndexChange={
                                                            updateCurrentSlide
                                                        }
                                                    />
                                                </div>,
                                                {
                                                    title: t(
                                                        'actions.galleryTitle',
                                                        { project: name },
                                                    ),
                                                    closeLabel: t(
                                                        'actions.closeGallery',
                                                    ),
                                                },
                                            )
                                        }
                                    >
                                        <ScoreDots
                                            variant="cluster"
                                            size="sm"
                                            color="primary-light"
                                        />
                                    </button>
                                ) : (
                                    <span
                                        className="projects__card-decoration"
                                        aria-hidden="true"
                                    >
                                        <ScoreDots
                                            variant="cluster"
                                            size="sm"
                                            color="primary-light"
                                        />
                                    </span>
                                )}
                                <span className="projects__index">{index}</span>
                            </div>

                            <div className="projects__body">
                                <h2>{name}</h2>
                                <p>
                                    <SkillText
                                        ns="projects"
                                        i18nKey={`items.${pid}.description`}
                                        origin={{
                                            kind: 'project',
                                            id: project.id,
                                        }}
                                    />
                                </p>
                                <p className="projects__role">
                                    <strong>{t('actions.role')}:</strong>{' '}
                                    <SkillText
                                        ns="projects"
                                        i18nKey={`items.${pid}.role`}
                                        origin={{
                                            kind: 'project',
                                            id: project.id,
                                        }}
                                    />
                                </p>
                                <div className="projects__tech">
                                    {project.skillIds.map((skillId) => (
                                        <SkillMention
                                            key={skillId}
                                            skillId={skillId}
                                            variant="tag"
                                            showIcon
                                            origin={{
                                                kind: 'project',
                                                id: project.id,
                                            }}
                                        />
                                    ))}
                                </div>
                                <div className="projects__footer">
                                    <div className="projects__actions">
                                        {project.demoUrl && (
                                            <Button
                                                as="a"
                                                href={project.demoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                variant="ghost"
                                                size="sm"
                                            >
                                                {t('actions.demo')} →
                                            </Button>
                                        )}
                                        <Button
                                            as="a"
                                            href={project.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            variant="ghost"
                                            size="sm"
                                            className="projects__repo-action"
                                        >
                                            <span className="projects__action-label">
                                                {t('actions.source')} →
                                            </span>
                                        </Button>
                                        {project.externalLinks.map((link) => (
                                            <Button
                                                key={link.href}
                                                as="a"
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                variant="ghost"
                                                size="sm"
                                                className="projects__repo-action"
                                            >
                                                <span className="projects__action-label">
                                                    {t(
                                                        link.labelKey as ProjectActionKey,
                                                    )}{' '}
                                                    →
                                                </span>
                                            </Button>
                                        ))}
                                        {project.relatedExperienceId && (
                                            <Button
                                                as="link"
                                                to={`/experience?entry=${project.relatedExperienceId}`}
                                                variant="ghost"
                                                size="sm"
                                            >
                                                {t('actions.relatedExperience')}{' '}
                                                →
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            <SectionDivider
                variant="braces"
                size="sm"
                color="muted"
                animated={false}
            />
            <section
                id="project-portfolio-site"
                tabIndex={-1}
                className="projects__about-site"
                aria-labelledby="projects-about-site-title"
            >
                <h2 id="projects-about-site-title">
                    <CodeSymbol variant="braces" size="sm" />
                    {t('site.title')}
                </h2>
                <p>
                    <SkillText
                        ns="projects"
                        i18nKey="site.description"
                        origin={{ kind: 'project', id: 'portfolio-site' }}
                    />
                </p>
                <Button
                    as="a"
                    href={projectsData.siteSource}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                >
                    {t('site.source')}
                </Button>
            </section>
        </section>
    );
}

export default Projects;
