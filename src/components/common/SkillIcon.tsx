import {
  Bot,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Terminal,
  TestTube2,
} from 'lucide-react';
import type { SkillItem } from '../../types/portfolio';

export function SkillIcon({ category }: { category: SkillItem['category'] }) {
  const props = { className: 'w-4 h-4 shrink-0', 'aria-hidden': true as const };

  switch (category) {
    case 'Programming':
      return <Code2 {...props} />;
    case 'AI & LLM':
      return <Bot {...props} />;
    case 'Backend':
      return <Server {...props} />;
    case 'Frontend':
      return <Layers {...props} />;
    case 'Databases':
      return <Database {...props} />;
    case 'Cloud & DevOps':
      return <Cloud {...props} />;
    case 'Quality Engineering':
      return <TestTube2 {...props} />;
    case 'Security':
      return <ShieldCheck {...props} />;
    default:
      return <Terminal {...props} />;
  }
}

export { Braces, Cpu, FileCode2, GitBranch, Lock };
