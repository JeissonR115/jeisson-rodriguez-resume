import Button from '@/components/ui/button';
import Carousel from '@/components/ui/carousel';
import Tag from '@/components/ui/tag';
import { CodeSymbol, ScoreDots, SectionDivider } from '@/components/decor';
import projectsData from '@/data/projects.json';
import type { AppResources } from '@/locales/types';
import { useModal } from '@/services/modal/useModal';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './projects.scss';

type ProjectsT = AppResources['projects'];
type ProjectId = keyof ProjectsT['items'];

function Projects() {
    const { t } = useTranslation('projects');
    const { openModal } = useModal();
    const [carouselIndexes, setCarouselIndexes] = useState<
        Record<string, number>
    >({});
    const projects = projectsData.items;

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
                        <article key={project.id} className="projects__card">
                            <div className="projects__media">
                                {hasMedia ? (
                                    <Carousel
                                        images={project.images}
                                        videos={project.videos}
                                        alt={name}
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
                                <p>{t(`items.${pid}.description`)}</p>
                                <p className="projects__role">
                                    <strong>{t('actions.role')}:</strong>{' '}
                                    {t(`items.${pid}.role`)}
                                </p>
                                <div className="projects__tech">
                                    {project.tech.map((tech) => (
                                        <Tag key={tech} label={tech} />
                                    ))}
                                </div>
                                {!project.demoUrl && (
                                    <p className="projects__demo-status">
                                        {t('actions.demoUnavailable')}
                                    </p>
                                )}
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
                                        >
                                            {t('actions.source')} →
                                        </Button>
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
                className="projects__about-site"
                aria-labelledby="projects-about-site-title"
            >
                <h2 id="projects-about-site-title">
                    <CodeSymbol variant="braces" size="sm" />
                    {t('site.title')}
                </h2>
                <p>{t('site.description')}</p>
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
