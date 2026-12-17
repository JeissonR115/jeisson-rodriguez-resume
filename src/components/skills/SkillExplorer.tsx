import { createContext, useContext, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { getSkillName, skillsById } from '@/data/skillCatalog';
import { SkillDetailPanel } from './SkillDetailPanel';
import type { SkillOrigin } from './SkillGroups';
import { getSkillProvenance } from '@/helpers/skillProvenance';
import {
    experiences,
    getCareerExample,
    type CareerRecord,
} from '@/data/careerRecords';
import { getProjectExample, projectRecords } from '@/data/projectCatalog';
import { Link } from 'react-router-dom';
import { SkillText } from './SkillText';

export type SkillExplorerActions = {
    selectedSkillId: string | null;
    onSelect: (skillId: string, origin?: SkillOrigin) => void;
};

type SkillSelection = {
    skillId: string;
    origin?: SkillOrigin;
};

const SkillExplorerContext = createContext<SkillExplorerActions | null>(null);

export function useSkillExplorer() {
    const context = useContext(SkillExplorerContext);
    if (!context) {
        throw new Error(
            'useSkillExplorer must be used inside SkillExplorerProvider',
        );
    }
    return context;
}

export function SkillExplorerProvider({ children }: { children: ReactNode }) {
    const [selection, setSelection] = useState<SkillSelection | null>(null);
    const { t, i18n } = useTranslation('skills');
    const skill = selection ? skillsById.get(selection.skillId) : undefined;
    const language = i18n.resolvedLanguage ?? i18n.language;

    const onSelect = (skillId: string, origin?: SkillOrigin) => {
        setSelection({ skillId, origin });
    };
    const closePanel = () => setSelection(null);

    const provenance = skill ? getSkillProvenance(skill.id) : null;
    const exampleLanguage = language.toLowerCase().startsWith('es')
        ? 'es'
        : 'en';
    const displayExample = (record: CareerRecord) =>
        getCareerExample(record, skill!.id)?.[exampleLanguage] ?? '[PENDIENTE]';
    const originRecord = selection?.origin
        ? selection.origin.kind === 'experience'
            ? experiences.find(({ id }) => id === selection.origin?.id)
            : selection.origin.kind === 'education'
              ? provenance?.studies.find(
                    ({ record }) => record.id === selection.origin?.id,
                )?.record
              : undefined
        : undefined;
    const originProject =
        selection?.origin?.kind === 'project'
            ? projectRecords.find(({ id }) => id === selection.origin?.id)
            : undefined;

    return (
        <SkillExplorerContext.Provider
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
                                    {getCareerExample(originRecord, skill.id)?.[
                                        exampleLanguage
                                    ] ?? '[PENDIENTE]'}
                                </p>
                            ) : originProject ? (
                                <p>
                                    {getProjectExample(
                                        originProject,
                                        skill.id,
                                    )?.[exampleLanguage] ?? '[PENDIENTE]'}
                                </p>
                            ) : (
                                <ul>
                                    {provenance?.experiences.map((record) => (
                                        <li key={record.id}>
                                            <strong>
                                                <SkillText ns="experience" i18nKey={record.titleKey} />{' '}—{' '}
                                                {record.org}
                                            </strong>
                                            <p>{displayExample(record)}</p>
                                        </li>
                                    ))}
                                    {provenance?.studies.map(({ record }) => (
                                        <li key={record.id}>
                                            <strong>
                                                <SkillText ns="education" i18nKey={record.titleKey} />{' '}—{' '}
                                                {record.org}
                                            </strong>
                                            <p>
                                                {getCareerExample(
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
                                                <SkillText ns="projects" i18nKey={project.titleKey} />
                                            </strong>
                                            <p>
                                                {getProjectExample(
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
                                        <SkillText ns="experience" i18nKey={record.titleKey} />{' '}—{' '}
                                        {record.org}{' '}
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
                                            <SkillText ns="education" i18nKey={record.titleKey} />
                                            {record.org ? ` — ${record.org}` : ''}{' '}
                                            <Link
                                                to={`/education?entry=${record.id}`}
                                                onClick={closePanel}
                                            >
                                                {t('detail.openEntry')}
                                            </Link>
                                            {record.credentialUrl && (
                                                <a href={record.credentialUrl} target="_blank" rel="noopener noreferrer">
                                                    {t('detail.openCertificate')}
                                                </a>
                                            )}
                                            {certificates.map((certificate) => (
                                                <a
                                                    key={certificate.id}
                                                    href={`https://drive.google.com/file/d/${certificate.driveFileId}/view`}
                                                    target="_blank"
                                                    rel="noreferrer noopener"
                                                >
                                                    {t('detail.openCertificate')}
                                                </a>
                                            ))}
                                        </li>
                                    ),
                                )}
                                {provenance?.projects.map((project) => (
                                    <li key={`project-${project.id}`}>
                                        <SkillText ns="projects" i18nKey={project.titleKey} />{' '}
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
        </SkillExplorerContext.Provider>
    );
}
