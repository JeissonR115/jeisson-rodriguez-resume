import { Trans } from 'react-i18next';
import type { ComponentType, ReactElement } from 'react';
import type { i18n as I18nInstance } from 'i18next';
import { useTranslation } from 'react-i18next';
import type { AppResources } from '@/locales/types';
import type SkillTypes from '@/data/skillTypes';
import type SkillOrigin from './SkillOrigin';
import { SkillMention } from './SkillMention';

const skillTags = {
    vbnet: 'vb-dotnet',
    csharp: 'csharp',
    react: 'react',
    javascript: 'javascript',
    sqlserver: 'sql-server',
    restapis: 'rest-apis',
    dotnet8: 'dotnet-8',
    aspnetcore: 'aspnet-core',
    typescript: 'typescript',
    nodejs: 'nodejs',
    express: 'express',
    mongodb: 'mongodb',
    chartjs: 'chartjs',
    esp32: 'esp32',
    nextjs: 'nextjs',
    nestjs: 'nestjs',
    prisma: 'prisma',
    postgresql: 'postgresql',
    godot4: 'godot-4',
    gdscript: 'gdscript',
    scss: 'scss',
    java: 'java',
    html: 'html',
    css: 'css',
    jquery: 'jquery',
    dotnetframework: 'dotnet-framework',
    wcf: 'wcf',
} as const satisfies Record<string, SkillTypes['SkillId']>;

type SkillTextProps = {
    ns: keyof AppResources;
    i18nKey: SkillTypes['SkillTranslationKey'];
    origin?: SkillOrigin;
};

type TypedTransProps = {
    ns: keyof AppResources;
    i18nKey: SkillTypes['SkillTranslationKey'];
    components: Record<string, ReactElement>;
    i18n: I18nInstance;
};

const TypedTrans = Trans as ComponentType<TypedTransProps>;

function SkillText({ ns, i18nKey, origin }: SkillTextProps) {
    const { i18n } = useTranslation(ns);
    const components = Object.fromEntries(
        Object.entries(skillTags).map(([tag, skillId]) => [
            tag,
            <SkillMention key={tag} skillId={skillId} origin={origin} />,
        ]),
    );

    return (
        <TypedTrans
            ns={ns}
            i18nKey={i18nKey}
            components={components}
            i18n={i18n}
        />
    );
}

export default SkillText;
