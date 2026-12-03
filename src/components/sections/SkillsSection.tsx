import { useState } from 'react';
import { motion } from 'motion/react';
import { skillCategories, skillsData } from '../../data/skills';
import type { SkillCategory } from '../../types/portfolio';
import { Reveal } from '../common/Reveal';
import { SkillIcon } from '../common/SkillIcon';

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All Skills');

  const filteredSkills =
    selectedCategory === 'All Skills'
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-color)] bg-[var(--bg-primary)] py-24 sm:py-28"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            MY TOOLKIT
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Technical Skills
          </h2>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            Technologies, frameworks, databases, and quality/security practices from my engineering work.
          </p>
        </Reveal>

        {/* Left-Aligned Filter Pills */}
        <Reveal delay={0.06}>
          <div
            role="group"
            aria-label="Filter skills by category"
            className="mb-4 flex flex-wrap gap-2"
          >
            {skillCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-all duration-150 ${
                    isSelected
                      ? 'bg-[var(--accent-primary)] font-semibold text-slate-950 shadow-sm'
                      : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="mb-8 font-mono text-xs text-[var(--text-muted)]">
            Showing {filteredSkills.length} technologies
          </p>
        </Reveal>

        {/* 8-Column Compact Brand-Colored Icon + Label Grid */}
        <motion.div
          layout
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8"
        >
          {filteredSkills.map((skill, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.05 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.012, 0.2) }}
              key={`${skill.category}-${skill.name}`}
              title={`${skill.name} — ${skill.description}`}
              className="card-surface group flex flex-col items-center justify-center rounded-2xl border px-3 py-4 text-center hover:-translate-y-1 hover:border-[var(--accent-primary)]/60"
            >
              <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-primary)]/80 transition-transform duration-200 group-hover:scale-110">
                <SkillIcon name={skill.name} category={skill.category} className="h-7 w-7" />
              </div>
              <h3 className="line-clamp-2 text-xs font-semibold leading-tight text-[var(--text-primary)]">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
