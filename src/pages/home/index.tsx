import Button from '@/components/ui/button';
import { DecorBackground, DecorShape } from '@/components/decor';
import { DocumentPreview } from '@/components/ui/documentPreview';
import { isVariant } from '@/components/ui/button/button.utils';
import { SkillMention } from '@/components/skills/SkillMention';
import { SkillText } from '@/components/skills/SkillText';
import profile from '@/data/profile.json';
import type { AppResources } from '@/locales/types';
import { useTranslation } from 'react-i18next';
import './home.scss';

type HomeT = AppResources['home'];
type Action = HomeT['hero']['actions'][number];

function Home() {
    const { t: tHome } = useTranslation('home');
    const { t: tAbout } = useTranslation('about');

    const actions = tHome('hero.actions', { returnObjects: true }) as Action[];
    const techSkillIds = [
        'react',
        'typescript',
        'csharp',
        'dotnet-8',
        'sql-server',
    ];
    const cvUrl = `${import.meta.env.BASE_URL}jeisson-rodriguez-cv.pdf`;
    const cvDocument = {
        title: tHome('hero.cvTitle'),
        thumbnailUrl: `${import.meta.env.BASE_URL}jeisson-rodriguez-cv-preview.png`,
        previewUrl: `${cvUrl}#toolbar=0&navpanes=0`,
        openUrl: cvUrl,
        downloadUrl: cvUrl,
        downloadFileName: 'jeisson-rodriguez-cv.pdf',
    };

    return (
        <section className="hero container">
            <DecorBackground variant="dots" animated parallax />

            {/* ─── Copy ─────────────────────────────── */}
            <div className="hero__content">
                {profile.available && (
                    <span className="hero__badge">
                        <span className="hero__badge-dot" aria-hidden />
                        {profile.location} · {tHome('hero.badge')}
                    </span>
                )}

                <h1 className="hero__name">
                    {tHome('hero.greeting')}
                    <span className="hero__name-accent">{profile.name}</span>
                </h1>

                <p className="hero__role">&lt; {tAbout('role')} /&gt;</p>

                <p className="hero__subtitle">
                    <SkillText ns="home" i18nKey="hero.subtitle" />
                </p>

                <blockquote className="hero__quote">
                    <SkillText ns="home" i18nKey="hero.quote" />
                </blockquote>

                <div className="hero__actions">
                    {actions.map((action) => (
                        <Button
                            key={action.href}
                            as="link"
                            to={action.href}
                            size="md"
                            variant={
                                isVariant(action.variant)
                                    ? action.variant
                                    : 'secondary'
                            }
                        >
                            {action.label}
                        </Button>
                    ))}
                    <Button
                        as="a"
                        href={`mailto:${profile.email}`}
                        size="md"
                        variant="primary"
                    >
                        {tHome('hero.contact')}
                    </Button>
                    <DocumentPreview
                        document={cvDocument}
                        trigger="button"
                        label={tHome('hero.downloadCv')}
                    />
                </div>

                <div className="hero__tags">
                    {techSkillIds.map((skillId, i) => (
                        <SkillMention
                            key={skillId}
                            skillId={skillId}
                            variant="tag"
                            tone={i === 0 ? 'accent' : 'default'}
                        />
                    ))}
                </div>
            </div>

            {/* ─── Visual: composición tecnológica ──── */}
            <div className="hero__visual">
                <div className="hero__glow" aria-hidden="true" />

                <div className="hero__ornaments" aria-hidden="true">
                    <span className="hero__ornament hero__ornament--sphere">
                        <DecorShape
                            variant="wireframe-sphere"
                            size="sm"
                            color="primary-light"
                            animated
                        />
                    </span>
                    <span className="hero__ornament hero__ornament--ring">
                        <DecorShape
                            variant="ring"
                            size="md"
                            color="primary"
                            animated
                        />
                    </span>
                    <span className="hero__ornament hero__ornament--pyramid">
                        <DecorShape
                            variant="pyramid"
                            size="sm"
                            color="muted"
                            animated
                        />
                    </span>
                </div>

                <div className="hero__code" aria-hidden="true">
                    <div className="hero__code-bar">
                        <span className="hero__dot hero__dot--a" />
                        <span className="hero__dot hero__dot--b" />
                        <span className="hero__dot hero__dot--c" />
                        <span className="hero__code-file">OrderService.cs</span>
                    </div>
                    <pre className="hero__code-body">
                        <code>
                            <span className="cm">
                                {'// Arquitectura limpia · capa de aplicación'}
                            </span>
                            {'\n'}
                            <span className="kw">public class</span>{' '}
                            <span className="ty">OrderService</span> :{' '}
                            <span className="ty">IOrderService</span>
                            {'\n{\n    '}
                            <span className="kw">private readonly</span>{' '}
                            <span className="ty">IUnitOfWork</span> _uow;
                            {'\n\n    '}
                            <span className="kw">public async</span>{' '}
                            <span className="ty">Task</span>&lt;
                            <span className="ty">Result</span>&gt;{' '}
                            <span className="fn">ProcessAsync</span>(
                            <span className="ty">Order</span> order)
                            {'\n    {\n        '}
                            <span className="kw">await</span> _uow.Orders.
                            <span className="fn">AddAsync</span>(order);
                            {'\n        '}
                            <span className="kw">return await</span> _uow.
                            <span className="fn">CommitAsync</span>();
                            <span className="hero__caret" />
                            {'\n    }\n}'}
                        </code>
                    </pre>
                </div>

                <div className="hero__chip hero__chip--dotnet">
                    <span className="hero__chip-icon" aria-hidden="true">
                        .N
                    </span>
                    <span className="hero__chip-text">
                        <strong>
                            <SkillMention skillId="dotnet-8">.NET</SkillMention>
                        </strong>
                        <em>
                            <SkillMention skillId="csharp">C#</SkillMention> ·{' '}
                            Backend
                        </em>
                    </span>
                </div>

                <div className="hero__chip hero__chip--sql">
                    <span
                        className="hero__chip-icon hero__chip-icon--blue"
                        aria-hidden="true"
                    >
                        DB
                    </span>
                    <span className="hero__chip-text">
                        <strong>
                            <SkillMention skillId="sql-server">
                                SQL Server
                            </SkillMention>
                        </strong>
                        <em>
                            Datos ·{' '}
                            <SkillMention skillId="sql-server">
                                T-SQL
                            </SkillMention>
                        </em>
                    </span>
                </div>

                <div className="hero__chip hero__chip--js">
                    <span
                        className="hero__chip-icon hero__chip-icon--amber"
                        aria-hidden="true"
                    >
                        JS
                    </span>
                    <span className="hero__chip-text">
                        <strong>
                            <SkillMention skillId="javascript" />
                        </strong>
                        <em>Frontend · SPA</em>
                    </span>
                </div>

                <div className="hero__chip hero__chip--api">
                    <span className="hero__chip-label">
                        Arquitectura{' '}
                        <SkillMention skillId="rest-apis">API</SkillMention>
                    </span>
                    <div className="hero__flow">
                        <span aria-hidden="true">Client</span>
                        <i>→</i>
                        <span className="hero__flow-mid">
                            <SkillMention skillId="rest-apis">API</SkillMention>
                        </span>
                        <i>→</i>
                        <span className="hero__flow-mid">
                            <SkillMention skillId="databases">DB</SkillMention>
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Home;
