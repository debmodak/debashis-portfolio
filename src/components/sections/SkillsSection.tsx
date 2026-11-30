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
    <section id="skills" className="py-20 sm:py-24" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            03 // Technical Stack
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-[var(--text-primary)]"
          >
            Skills &amp;{' '}
            <span className="text-[var(--accent-primary)]">engineering tools.</span>
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Resume-verified technologies across Generative AI, Python backend engineering, full-stack
            web development, cloud infrastructure, quality engineering, and security.
          </p>
        </Reveal>

        {/* Accessible Category Filter Pills */}
        <Reveal delay={0.08}>
          <div
            role="group"
            aria-label="Filter skills by category"
            className="mb-8 flex flex-wrap gap-2"
          >
            {skillCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-medium transition-all duration-150 ${
                    isSelected
                      ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                      : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Skills Grid */}
        <motion.div
          layout
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {filteredSkills.map((skill, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.05 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.015, 0.25) }}
              key={`${skill.category}-${skill.name}`}
              title={skill.description}
              className="card-surface group rounded-2xl border p-4 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/70"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-tint)] text-[var(--accent-primary)] transition-colors duration-200 group-hover:bg-[var(--accent-primary)] group-hover:text-white">
                  <SkillIcon name={skill.name} category={skill.category} />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-[var(--text-primary)]">
                    {skill.name}
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                    {skill.category}
                  </p>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
