import type { IconType } from '@icons-pack/react-simple-icons';
import {
    SiChartdotjs,
    SiCss,
    SiDotnet,
    SiExpress,
    SiGit,
    SiGodotengine,
    SiHtml5,
    SiJavascript,
    SiMongodb,
    SiNestjs,
    SiNodedotjs,
    SiNextdotjs,
    SiPostgresql,
    SiPrisma,
    SiReact,
    SiSass,
    SiTypescript,
} from '@icons-pack/react-simple-icons';
import type SkillTypes from '@/data/skillTypes';

type SkillId = SkillTypes['SkillId'];

const ICON_MAP: Partial<Record<SkillId, IconType>> = {
    react: SiReact,
    javascript: SiJavascript,
    'dotnet-8': SiDotnet,
    'aspnet-core': SiDotnet,
    typescript: SiTypescript,
    git: SiGit,
    nodejs: SiNodedotjs,
    express: SiExpress,
    mongodb: SiMongodb,
    chartjs: SiChartdotjs,
    nextjs: SiNextdotjs,
    nestjs: SiNestjs,
    prisma: SiPrisma,
    postgresql: SiPostgresql,
    'godot-4': SiGodotengine,
    scss: SiSass,
    html: SiHtml5,
    css: SiCss,
};

export default ICON_MAP;
