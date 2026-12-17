import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import skillCatalog from '@/data/skillCatalog';
import SkillDetailPanel from './SkillDetailPanel';
import type SkillOrigin from './SkillOrigin';
import type SkillTypes from '@/data/skillTypes';
import skillProvenance from '@/helpers/skillProvenance';
import careerRecords from '@/data/careerRecords';
import projectCatalog from '@/data/projectCatalog';
import { Link } from 'react-router-dom';
import SkillText from './SkillText';
import skillExplorerContext from './skillExplorerContext';
import type CareerRecordTypes from '@/data/careerRecordTypes';

const { getSkillName } = skillCatalog;
type CareerRecord = CareerRecordTypes['CareerRecord'];

type SkillSelection = {
    skillId: SkillTypes['SkillId'];
    origin?: SkillOrigin;
};

function SkillExplorer({ children }: { children: ReactNode }) {
    const [selection, setSelection] = useState<SkillSelection | null>(null);
    const { t, i18n } = useTranslation('skills');
    const skill = selection
        ? skillCatalog.skillsById.get(selection.skillId)
        : undefined;
    const language = i18n.resolvedLanguage ?? i18n.language;

    const onSelect = (
        skillId: SkillTypes['SkillId'],
        origin?: SkillOrigin,
    ) => {
        setSelection({ skillId, origin });
    };
    const closePanel = () => setSelection(null);

    const provenance = skill
        ? skillProvenance.getSkillProvenance(skill.id)
        : null;
    const exampleLanguage = language.toLowerCase().startsWith('es')
        ? 'es'
        : 'en';
    const displayExample = (record: CareerRecord) =>
        careerRecords.getCareerExample(record, skill!.id)?.[exampleLanguage] ??
        '[PENDIENTE]';
    const originRecord = selection?.origin
        ? selection.origin.kind === 'experience'
            ? careerRecords.experiences.find(
                  ({ id }) => id === selection.origin?.id,
              )
            : selection.origin.kind === 'education'
              ? provenance?.studies.find(
                    ({ record }) => record.id === selection.origin?.id,
                )?.record
              : undefined
        : undefined;
    const originProject =
        selection?.origin?.kind === 'project'
            ? projectCatalog.projectRecords.find(
                  ({ id }) => id === selection.origin?.id,
              )
            : undefined;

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
                title={skill ? getSkillName(skill, language) : ''}
                closeLabel={t('detail.close')}
                onClose={closePanel}
            >
                {skill && (
                    <div className="skill-detail-panel__content">
                        <p className="skill-detail-panel__skill-name">
                            {getSkillName(skill, language)}
                        </p>
                        <section aria-labelledby="skill-detail-example-title">
                            <h3 id="skill-detail-example-title">
                                {t('detail.example')}
                            </h3>
                            {selection?.origin?.kind === 'experience' &&
                            originRecord ? (
                                <p>{displayExample(originRecord)}</p>
                            ) : selection?.origin?.kind === 'education' &&
                              originRecord ? (
                                <p>
                                    {careerRecords.getCareerExample(
                                        originRecord,
                                        skill.id,
                                    )?.[exampleLanguage] ?? '[PENDIENTE]'}
                                </p>
                            ) : originProject ? (
                                <p>
                                    {projectCatalog.getProjectExample(
                                        originProject,
                                        skill.id,
                                    )?.[exampleLanguage] ?? '[PENDIENTE]'}
                                </p>
                            ) : (
                                <ul>
                                    {provenance?.experiences.map((record) => (
                                        <li key={record.id}>
                                            <strong>
                                                <SkillText
                                                    ns="experience"
                                                    i18nKey={record.titleKey}
                                                />{' '}
                                                — {record.org}
                                            </strong>
                                            <p>{displayExample(record)}</p>
                                        </li>
                                    ))}
                                    {provenance?.studies.map(({ record }) => (
                                        <li key={record.id}>
                                            <strong>
                                                <SkillText
                                                    ns="education"
                                                    i18nKey={record.titleKey}
                                                />{' '}
                                                — {record.org}
                                            </strong>
                                            <p>
                                                {careerRecords.getCareerExample(
                                                    record,
                                                    skill.id,
                                                )?.[exampleLanguage] ??
                                                    '[PENDIENTE]'}
                                            </p>
                                        </li>
                                    ))}
                                    {provenance?.projects.map((project) => (
                                        <li key={`project-${project.id}`}>
                                            <strong>
                                                <SkillText
                                                    ns="projects"
                                                    i18nKey={project.titleKey}
                                                />
                                            </strong>
                                            <p>
                                                {projectCatalog.getProjectExample(
                                                    project,
                                                    skill.id,
                                                )?.[exampleLanguage] ??
                                                    '[PENDIENTE]'}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                        <section aria-labelledby="skill-detail-provenance-title">
                            <h3 id="skill-detail-provenance-title">
                                {t('detail.learnedAt')}
                            </h3>
                            <ul>
                            {provenance?.experiences.map((record) => (
                                    <li key={`experience-${record.id}`}>
                                        <SkillText
                                            ns="experience"
                                            i18nKey={record.titleKey}
                                        />{' '}
                                        — {record.org}{' '}
                                        <Link
                                            to={`/experience?entry=${record.id}`}
                                            onClick={closePanel}
                                        >
                                            {t('detail.openEntry')}
                                        </Link>
                                    </li>
                                ))}
                                {provenance?.studies.map(
                                    ({ record, certificates }) => (
                                        <li key={`study-${record.id}`}>
                                            <SkillText
                                                ns="education"
                                                i18nKey={record.titleKey}
                                            />
                                            {record.org
                                                ? ` — ${record.org}`
                                                : ''}{' '}
                                            <Link
                                                to={`/education?entry=${record.id}`}
                                                onClick={closePanel}
                                            >
                                                {t('detail.openEntry')}
                                            </Link>
                                            {record.credentialUrl && (
                                                <a
                                                    href={record.credentialUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    {t(
                                                        'detail.openCertificate',
                                                    )}
                                                </a>
                                            )}
                                            {certificates.map((certificate) => (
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
                                            ))}
                                        </li>
                                    ),
                                )}
                                {provenance?.projects.map((project) => (
                                    <li key={`project-${project.id}`}>
                                        <SkillText
                                            ns="projects"
                                            i18nKey={project.titleKey}
                                        />{' '}
                                        <Link
                                            to={`/projects?entry=${project.id}`}
                                            onClick={closePanel}
                                        >
                                            {t('detail.openEntry')}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>
                )}
            </SkillDetailPanel>
        </skillExplorerContext.Provider>
    );
}

export default SkillExplorer;
