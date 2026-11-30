import { useEffect, useRef, useState } from 'react';
import { Terminal, X } from 'lucide-react';
import { profileData } from '../../data/profile';
import { experienceData } from '../../data/experience';
import { projectsData } from '../../data/projects';
import { researchData } from '../../data/research';

interface DeveloperTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TerminalEntry {
  command: string;
  output: string[];
}

const COMMAND_HELP = [
  'Available commands:',
  '  help        Show available commands',
  '  about       Summary of Debashis Modak',
  '  skills      Core engineering & AI stack',
  '  experience  Career progression at 366Pi & Nash Industries',
  '  projects    Featured and additional repositories',
  '  research    IEEE EDKCON 2024 publication details',
  '  github      GitHub profile & handle',
  '  contact     Email and LinkedIn details',
  '  clear       Clear terminal output',
];

function runSimulatedCommand(raw: string): string[] {
  const cmd = raw.trim().toLowerCase();
  switch (cmd) {
    case 'help':
      return COMMAND_HELP;
    case 'about':
      return [
        `${profileData.name} — ${profileData.currentRole} @ ${profileData.currentOrganization}`,
        `Location: ${profileData.location}`,
        profileData.summary,
      ];
    case 'skills':
      return [
        'Languages: Python, TypeScript, JavaScript, Java, SQL, Go',
        'AI & LLM: RAG, LangChain, Ollama, llama.cpp, GGUF, MedGemma, Qwen2.5, ChromaDB',
        'Backend & Frontend: FastAPI, Pydantic, Node.js, Express.js, SQLAlchemy, Alembic, Next.js, React, Tailwind CSS',
        'Cloud, QA & Security: Microsoft Azure, Docker, Pytest, LLM Evaluation, RBAC, Vulnerability Assessment',
      ];
    case 'experience':
      return experienceData.flatMap((group) => [
        `[${group.organization} — ${group.location}]`,
        ...group.roles.map((r) => `  • ${r.title} (${r.duration})`),
      ]);
    case 'projects':
      return projectsData.map((p) => `• ${p.title} [${p.category}] -> ${p.githubUrl}`);
    case 'research':
      return [
        `${researchData.conference}: ${researchData.title}`,
        `Repository: ${researchData.repositoryUrl}`,
        `Semantic Scholar: ${researchData.semanticScholarUrl}`,
      ];
    case 'github':
      return [
        `GitHub Username: ${profileData.githubUsername}`,
        `Profile URL: ${profileData.githubUrl}`,
      ];
    case 'contact':
      return [
        `Email: ${profileData.email}`,
        `LinkedIn: ${profileData.linkedinUrl}`,
        `Location: ${profileData.location}`,
      ];
    default:
      return [`Command not found: "${cmd}". Type "help" to see supported commands.`];
  }
}

export function DeveloperTerminalModal({ isOpen, onClose }: DeveloperTerminalModalProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      command: 'help',
      output: [
        'Welcome to Debashis Modak interactive portfolio CLI (simulated local lookup).',
        ...COMMAND_HELP,
      ],
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    if (trimmed.toLowerCase() === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }
    setHistory((prev) => [...prev, { command: trimmed, output: runSimulatedCommand(trimmed) }]);
    setInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="terminal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0b0f19] text-slate-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
            <Terminal className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span id="terminal-modal-title">debmodak@portfolio: ~ (simulated)</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close developer terminal"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
          {history.map((entry, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-sky-400">$ {entry.command}</div>
              {entry.output.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap text-slate-300">
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-slate-800 bg-[#070a12] px-4 py-3 font-mono text-xs"
        >
          <span className="text-sky-400" aria-hidden="true">
            $
          </span>
          <label htmlFor="terminal-command-input" className="sr-only">
            Terminal command
          </label>
          <input
            id="terminal-command-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (e.g. help, experience, projects)..."
            className="flex-1 bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
