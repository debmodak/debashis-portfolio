import {
  Activity,
  Bot,
  Boxes,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCheck2,
  Gauge,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  TestTube2,
  Workflow,
} from 'lucide-react';
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGo,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOllama,
  SiPostgresql,
  SiPydantic,
  SiPytest,
  SiPython,
  SiReact,
  SiSqlalchemy,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { TbApi, TbSql, TbVector } from 'react-icons/tb';
import { VscAzure, VscAzureDevops } from 'react-icons/vsc';
import type { SkillItem } from '../../types/portfolio';

interface SkillIconProps {
  name?: string;
  category: SkillItem['category'];
  className?: string;
}

export function SkillIcon({ name, category, className = 'w-6 h-6 shrink-0' }: SkillIconProps) {
  if (name) {
    switch (name) {
      case 'Python':
        return <SiPython className={className} style={{ color: '#3776AB' }} aria-hidden="true" />;
      case 'TypeScript':
        return <SiTypescript className={className} style={{ color: '#3178C6' }} aria-hidden="true" />;
      case 'JavaScript':
        return <SiJavascript className={className} style={{ color: '#F7DF1E' }} aria-hidden="true" />;
      case 'Java':
        return <FaJava className={className} style={{ color: '#ED8B00' }} aria-hidden="true" />;
      case 'SQL':
        return <TbSql className={className} style={{ color: '#00758F' }} aria-hidden="true" />;
      case 'Go':
        return <SiGo className={className} style={{ color: '#00ADD8' }} aria-hidden="true" />;
      case 'Retrieval-Augmented Generation':
        return <Workflow className={className} style={{ color: '#38BDF8' }} aria-hidden="true" />;
      case 'LangChain':
        return <SiLangchain className={className} style={{ color: '#10B981' }} aria-hidden="true" />;
      case 'Ollama':
        return <SiOllama className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
      case 'llama.cpp':
        return <Cpu className={className} style={{ color: '#A855F7' }} aria-hidden="true" />;
      case 'GGUF Quantization':
        return <Cpu className={className} style={{ color: '#EC4899' }} aria-hidden="true" />;
      case 'MedGemma':
        return <Bot className={className} style={{ color: '#14B8A6' }} aria-hidden="true" />;
      case 'Qwen2.5':
        return <Bot className={className} style={{ color: '#818CF8' }} aria-hidden="true" />;
      case 'Embeddings':
        return <TbVector className={className} style={{ color: '#06B6D4' }} aria-hidden="true" />;
      case 'Vector Search':
        return <Search className={className} style={{ color: '#22D3EE' }} aria-hidden="true" />;
      case 'Prompt Engineering':
        return <Sparkles className={className} style={{ color: '#F59E0B' }} aria-hidden="true" />;
      case 'Token Metering':
        return <Gauge className={className} style={{ color: '#FB7185' }} aria-hidden="true" />;
      case 'FastAPI':
        return <SiFastapi className={className} style={{ color: '#009688' }} aria-hidden="true" />;
      case 'Pydantic':
        return <SiPydantic className={className} style={{ color: '#E92063' }} aria-hidden="true" />;
      case 'Node.js':
        return <SiNodedotjs className={className} style={{ color: '#339933' }} aria-hidden="true" />;
      case 'Express.js':
        return <SiExpress className={className} style={{ color: '#94A3B8' }} aria-hidden="true" />;
      case 'REST APIs':
        return <TbApi className={className} style={{ color: '#38BDF8' }} aria-hidden="true" />;
      case 'SQLAlchemy':
        return <SiSqlalchemy className={className} style={{ color: '#D71F00' }} aria-hidden="true" />;
      case 'Alembic':
        return <GitBranch className={className} style={{ color: '#F97316' }} aria-hidden="true" />;
      case 'Next.js':
        return <SiNextdotjs className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
      case 'React':
        return <SiReact className={className} style={{ color: '#61DAFB' }} aria-hidden="true" />;
      case 'Tailwind CSS':
        return <SiTailwindcss className={className} style={{ color: '#06B6D4' }} aria-hidden="true" />;
      case 'HTML':
        return <SiHtml5 className={className} style={{ color: '#E34F26' }} aria-hidden="true" />;
      case 'CSS':
        return <SiCss className={className} style={{ color: '#1572B6' }} aria-hidden="true" />;
      case 'Azure SQL':
        return <VscAzure className={className} style={{ color: '#0078D4' }} aria-hidden="true" />;
      case 'PostgreSQL':
        return <SiPostgresql className={className} style={{ color: '#4169E1' }} aria-hidden="true" />;
      case 'MongoDB':
        return <SiMongodb className={className} style={{ color: '#47A248' }} aria-hidden="true" />;
      case 'MySQL':
        return <SiMysql className={className} style={{ color: '#4479A1' }} aria-hidden="true" />;
      case 'SQLite':
        return <SiSqlite className={className} style={{ color: '#0EA5E9' }} aria-hidden="true" />;
      case 'ChromaDB':
        return <Database className={className} style={{ color: '#F59E0B' }} aria-hidden="true" />;
      case 'Microsoft Azure':
      case 'Microsoft Entra ID':
        return <VscAzure className={className} style={{ color: '#0078D4' }} aria-hidden="true" />;
      case 'Azure Key Vault':
        return <KeyRound className={className} style={{ color: '#FBBF24' }} aria-hidden="true" />;
      case 'Azure DevOps':
        return <VscAzureDevops className={className} style={{ color: '#0078D7' }} aria-hidden="true" />;
      case 'Azure Monitor':
        return <Activity className={className} style={{ color: '#38BDF8' }} aria-hidden="true" />;
      case 'Docker':
        return <SiDocker className={className} style={{ color: '#2496ED' }} aria-hidden="true" />;
      case 'Git':
        return <SiGit className={className} style={{ color: '#F05032' }} aria-hidden="true" />;
      case 'GitHub':
        return <SiGithub className={`${className} text-[var(--text-primary)]`} aria-hidden="true" />;
      case 'CI/CD':
        return <Workflow className={className} style={{ color: '#10B981' }} aria-hidden="true" />;
      case 'Linux':
        return <SiLinux className={className} style={{ color: '#FCC624' }} aria-hidden="true" />;
      case 'Blockchain':
        return <Boxes className={className} style={{ color: '#8B5CF6' }} aria-hidden="true" />;
      case 'Pytest':
        return <SiPytest className={className} style={{ color: '#0A9EDC' }} aria-hidden="true" />;
      case 'Automated Testing':
        return <CheckCircle2 className={className} style={{ color: '#10B981' }} aria-hidden="true" />;
      case 'Regression Testing':
        return <FileCheck2 className={className} style={{ color: '#38BDF8' }} aria-hidden="true" />;
      case 'LLM Evaluation':
        return <TestTube2 className={className} style={{ color: '#A855F7' }} aria-hidden="true" />;
      case 'RBAC':
        return <Lock className={className} style={{ color: '#F59E0B' }} aria-hidden="true" />;
      case 'Vulnerability Assessment':
        return <ShieldAlert className={className} style={{ color: '#F43F5E' }} aria-hidden="true" />;
      case 'Security Testing Support':
        return <ShieldCheck className={className} style={{ color: '#34D399' }} aria-hidden="true" />;
    }
  }

  switch (category) {
    case 'Programming':
      return <Code2 className={className} style={{ color: '#38BDF8' }} aria-hidden="true" />;
    case 'AI & LLM':
      return <Bot className={className} style={{ color: '#14B8A6' }} aria-hidden="true" />;
    case 'Backend':
      return <Server className={className} style={{ color: '#818CF8' }} aria-hidden="true" />;
    case 'Frontend':
      return <Layers className={className} style={{ color: '#61DAFB' }} aria-hidden="true" />;
    case 'Databases':
      return <Database className={className} style={{ color: '#F59E0B' }} aria-hidden="true" />;
    case 'Cloud & DevOps':
      return <Cloud className={className} style={{ color: '#0078D4' }} aria-hidden="true" />;
    case 'Quality Engineering':
      return <TestTube2 className={className} style={{ color: '#10B981' }} aria-hidden="true" />;
    case 'Security':
      return <ShieldCheck className={className} style={{ color: '#F43F5E' }} aria-hidden="true" />;
    default:
      return <Terminal className={className} style={{ color: '#38BDF8' }} aria-hidden="true" />;
  }
}
