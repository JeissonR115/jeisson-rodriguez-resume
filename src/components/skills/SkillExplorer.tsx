import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import skillCatalog from '@/data/skillCatalog';
import skillProvenance from '@/helpers/skillProvenance';
import careerRecords from '@/data/careerRecords';
import projectCatalog from '@/data/projectCatalog';
import SkillDetailPanel from './SkillDetailPanel';
import type SkillOrigin from './SkillOrigin';
import type SkillTypes from '@/data/skillTypes';
import skillExplorerContext from './skillExplorerContext';
import SkillText from './SkillText';
import SkillIcon from './SkillIcon';

type SkillSelection = { skillId: SkillTypes['SkillId'] };

function SkillExplorer({ children }: { children: ReactNode }) {
    const [selection, setSelection] = useState<SkillSelection | null>(null);
    const { t, i18n } = useTranslation('skills');
    const skill = selection
        ? skillCatalog.skillsById.get(selection.skillId)
        : undefined;
    const language = i18n.resolvedLanguage ?? i18n.language;
    const exampleLanguage = language.toLowerCase().startsWith('es')
        ? 'es'
        : 'en';

    const onSelect = (
        skillId: SkillTypes['SkillId'],
        _origin?: SkillOrigin,
    ) => {
        setSelection({ skillId });
    };
    const closePanel = () => setSelection(null);
    const provenance = skill
        ? skillProvenance.getSkillProvenance(skill.id)
        : null;

    return (
        <skillExplorerContext.Provider
            value={{
                selectedSkillId: selection?.skillId ?? null,
                onSelect,
            }}
        >
            {children}
            <SkillDetailPanel
                isOpen={skill !== undefined}
                title={skill ? skillCatalog.getSkillName(skill, language) : ''}
                closeLabel={t('detail.close')}
                onClose={closePanel}
            >
                {skill && provenance && (
                    <div className="skill-detail-panel__content">
                        <SkillIcon skillId={skill.id} />
                        <section aria-labelledby="skill-detail-provenance-title">
                            <h3 id="skill-detail-provenance-title">
                                {t('detail.learnedAt')}
                            </h3>
                            <ul>
                                {provenance.experiences.map((record) => {
                                    const summary =
                                        careerRecords.getCareerExample(
                                            record,
                                            skill.id,
                                        )?.[exampleLanguage];
                                    return (
                                        <li key={`experience-${record.id}`}>
                                            <strong>
                                                <SkillText
                                                    ns="experience"
                                                    i18nKey={record.titleKey}
                                                />
                                                {record.org
                                                    ? ` — ${record.org}`
                                                    : ''}
                                            </strong>
                                            <Link
                                                to={`/experience?entry=${record.id}`}
                                                onClick={closePanel}
                                            >
                                                {t('detail.openEntry')}
                                            </Link>
                                            {summary?.trim() && (
                                                <p>{summary}</p>
                                            )}
                                        </li>
                                    );
                                })}
                                {provenance.studies.map(
                                    ({ record, certificates }) => {
                                        const summary =
                                            careerRecords.getCareerExample(
                                                record,
                                                skill.id,
                                            )?.[exampleLanguage];
                                        return (
                                            <li key={`study-${record.id}`}>
                                                <strong>
                                                    <SkillText
                                                        ns="education"
                                                        i18nKey={
                                                            record.titleKey
                                                        }
                                                    />
                                                    {record.org
                                                        ? ` — ${record.org}`
                                                        : ''}
                                                </strong>
                                                <Link
                                                    to={`/education?entry=${record.id}`}
                                                    onClick={closePanel}
                                                >
                                                    {t('detail.openEntry')}
                                                </Link>
                                                {record.credentialUrl && (
                                                    <a
                                                        href={
                                                            record.credentialUrl
                                                        }
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        {t(
                                                            'detail.openCertificate',
                                                        )}
                                                    </a>
                                                )}
                                                {certificates.map(
                                                    (certificate) => (
                                                        <a
                                                            key={certificate.id}
                                                            href={`https://drive.google.com/file/d/${certificate.driveFileId}/view`}
                                                            target="_blank"
                                                            rel="noreferrer noopener"
                                                        >
                                                            {t(
                                                                'detail.openCertificate',
                                                            )}
                                                        </a>
                                                    ),
                                                )}
                                                {summary?.trim() && (
                                                    <p>{summary}</p>
                                                )}
                                            </li>
                                        );
                                    },
                                )}
                                {provenance.projects.map((project) => {
                                    const summary =
                                        projectCatalog.getProjectExample(
                                            project,
                                            skill.id,
                                        )?.[exampleLanguage];
                                    return (
                                        <li key={`project-${project.id}`}>
                                            <strong>
                                                <SkillText
                                                    ns="projects"
                                                    i18nKey={project.titleKey}
                                                />
                                            </strong>
                                            <Link
                                                to={`/projects?entry=${project.id}`}
                                                onClick={closePanel}
                                            >
                                                {t('detail.openEntry')}
                                            </Link>
                                            {summary?.trim() && (
                                                <p>{summary}</p>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    </div>
                )}
            </SkillDetailPanel>
        </skillExplorerContext.Provider>
    );
}

export default SkillExplorer;
