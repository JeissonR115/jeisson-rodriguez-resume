import { Trans } from 'react-i18next';
import { SkillMention } from './SkillMention';
import type { SkillOrigin } from './SkillGroups';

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
} as const;

type SkillTextProps = {
    ns: string;
    i18nKey: string;
    origin?: SkillOrigin;
};

export function SkillText({ ns, i18nKey, origin }: SkillTextProps) {
    const components = Object.fromEntries(
        Object.entries(skillTags).map(([tag, skillId]) => [
            tag,
            <SkillMention key={tag} skillId={skillId} origin={origin} />,
        ]),
    );

    return (
        <Trans
            ns={ns as never}
            i18nKey={i18nKey as never}
            components={components}
        />
    );
}
