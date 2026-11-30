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
}

export function SkillIcon({ name, category }: SkillIconProps) {
  const cls = 'w-4 h-4 shrink-0';

  if (name) {
    switch (name) {
      case 'Python':
        return <SiPython className={cls} aria-hidden="true" />;
      case 'TypeScript':
        return <SiTypescript className={cls} aria-hidden="true" />;
      case 'JavaScript':
        return <SiJavascript className={cls} aria-hidden="true" />;
      case 'Java':
        return <FaJava className={cls} aria-hidden="true" />;
      case 'SQL':
        return <TbSql className={cls} aria-hidden="true" />;
      case 'Go':
        return <SiGo className={cls} aria-hidden="true" />;
      case 'Retrieval-Augmented Generation':
        return <Workflow className={cls} aria-hidden="true" />;
      case 'LangChain':
        return <SiLangchain className={cls} aria-hidden="true" />;
      case 'Ollama':
        return <SiOllama className={cls} aria-hidden="true" />;
      case 'llama.cpp':
      case 'GGUF Quantization':
        return <Cpu className={cls} aria-hidden="true" />;
      case 'MedGemma':
      case 'Qwen2.5':
        return <Bot className={cls} aria-hidden="true" />;
      case 'Embeddings':
        return <TbVector className={cls} aria-hidden="true" />;
      case 'Vector Search':
        return <Search className={cls} aria-hidden="true" />;
      case 'Prompt Engineering':
        return <Sparkles className={cls} aria-hidden="true" />;
      case 'Token Metering':
        return <Gauge className={cls} aria-hidden="true" />;
      case 'FastAPI':
        return <SiFastapi className={cls} aria-hidden="true" />;
      case 'Pydantic':
        return <SiPydantic className={cls} aria-hidden="true" />;
      case 'Node.js':
        return <SiNodedotjs className={cls} aria-hidden="true" />;
      case 'Express.js':
        return <SiExpress className={cls} aria-hidden="true" />;
      case 'REST APIs':
        return <TbApi className={cls} aria-hidden="true" />;
      case 'SQLAlchemy':
        return <SiSqlalchemy className={cls} aria-hidden="true" />;
      case 'Alembic':
        return <GitBranch className={cls} aria-hidden="true" />;
      case 'Next.js':
        return <SiNextdotjs className={cls} aria-hidden="true" />;
      case 'React':
        return <SiReact className={cls} aria-hidden="true" />;
      case 'Tailwind CSS':
        return <SiTailwindcss className={cls} aria-hidden="true" />;
      case 'HTML':
        return <SiHtml5 className={cls} aria-hidden="true" />;
      case 'CSS':
        return <SiCss className={cls} aria-hidden="true" />;
      case 'Azure SQL':
        return <VscAzure className={cls} aria-hidden="true" />;
      case 'PostgreSQL':
        return <SiPostgresql className={cls} aria-hidden="true" />;
      case 'MongoDB':
        return <SiMongodb className={cls} aria-hidden="true" />;
      case 'MySQL':
        return <SiMysql className={cls} aria-hidden="true" />;
      case 'SQLite':
        return <SiSqlite className={cls} aria-hidden="true" />;
      case 'ChromaDB':
        return <Database className={cls} aria-hidden="true" />;
      case 'Microsoft Azure':
      case 'Microsoft Entra ID':
        return <VscAzure className={cls} aria-hidden="true" />;
      case 'Azure Key Vault':
        return <KeyRound className={cls} aria-hidden="true" />;
      case 'Azure DevOps':
        return <VscAzureDevops className={cls} aria-hidden="true" />;
      case 'Azure Monitor':
        return <Activity className={cls} aria-hidden="true" />;
      case 'Docker':
        return <SiDocker className={cls} aria-hidden="true" />;
      case 'Git':
        return <SiGit className={cls} aria-hidden="true" />;
      case 'GitHub':
        return <SiGithub className={cls} aria-hidden="true" />;
      case 'CI/CD':
        return <Workflow className={cls} aria-hidden="true" />;
      case 'Linux':
        return <SiLinux className={cls} aria-hidden="true" />;
      case 'Blockchain':
        return <Boxes className={cls} aria-hidden="true" />;
      case 'Pytest':
        return <SiPytest className={cls} aria-hidden="true" />;
      case 'Automated Testing':
        return <CheckCircle2 className={cls} aria-hidden="true" />;
      case 'Regression Testing':
        return <FileCheck2 className={cls} aria-hidden="true" />;
      case 'LLM Evaluation':
        return <TestTube2 className={cls} aria-hidden="true" />;
      case 'RBAC':
        return <Lock className={cls} aria-hidden="true" />;
      case 'Vulnerability Assessment':
        return <ShieldAlert className={cls} aria-hidden="true" />;
      case 'Security Testing Support':
        return <ShieldCheck className={cls} aria-hidden="true" />;
    }
  }

  switch (category) {
    case 'Programming':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'AI & LLM':
      return <Bot className={cls} aria-hidden="true" />;
    case 'Backend':
      return <Server className={cls} aria-hidden="true" />;
    case 'Frontend':
      return <Layers className={cls} aria-hidden="true" />;
    case 'Databases':
      return <Database className={cls} aria-hidden="true" />;
    case 'Cloud & DevOps':
      return <Cloud className={cls} aria-hidden="true" />;
    case 'Quality Engineering':
      return <TestTube2 className={cls} aria-hidden="true" />;
    case 'Security':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    default:
      return <Terminal className={cls} aria-hidden="true" />;
  }
}
