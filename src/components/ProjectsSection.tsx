import React, { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import {
  SliverIllustration,
  StockoutIllustration,
  FinancialIllustration,
} from './ProjectIllustrations';
import { ProjectDetailModal } from './ProjectDetailModal';

type ProjectFilter = 'All' | 'Industrial' | 'Machine Learning' | 'Mathematics';

const FILTERS: ProjectFilter[] = ['All', 'Industrial', 'Machine Learning', 'Mathematics'];

function renderIllustration(id: ProjectItem['id']) {
  switch (id) {
    case 'sliver':
      return <SliverIllustration />;
    case 'stockout':
      return <StockoutIllustration />;
    case 'financial':
      return <FinancialIllustration />;
  }
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="projects" className="py-20 bg-white border-t border-[#EDE8FF]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-lg">
            <p className="text-sm font-semibold text-[#7557F5] tracking-wide">
              Selected Works
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202033]">
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-[#4E4E6A]">
              Applied industrial systems, Machine Learning classification, and mathematical modeling projects.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-xl bg-[#F8F7FC] border border-[#E6E2F8] shrink-0"
            role="group"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#7557F5] text-white shadow-sm'
                      : 'text-[#4E4E6A] hover:text-[#202033] hover:bg-white/70'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                onMouseMove={handleCardMouseMove}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group relative overflow-hidden rounded-2xl bg-white border border-[#E6E2F8] p-5 shadow-sm hover:shadow-xl hover:shadow-[#7557F5]/10 hover:border-[#7557F5]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Mouse-tracking radial spotlight */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(117, 87, 245, 0.08), transparent 65%)',
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  {renderIllustration(project.id)}

                  <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[#5B5B76]">
                    <span className="text-[#7557F5]">{project.statusLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#202033] group-hover:text-[#7557F5] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#4E4E6A] leading-relaxed">
                    {project.summary}
                  </p>

                  {project.algorithmOrMethod && (
                    <p className="mt-3 text-xs font-medium text-[#202033]">
                      Method: <span className="text-[#4E4E6A] font-normal">{project.algorithmOrMethod}</span>
                    </p>
                  )}
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t border-[#EDE8FF] space-y-4">
                  <p className="text-xs font-mono text-[#5B5B76]">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`View details for ${project.title}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#EDE8FF] px-4 py-2.5 text-sm font-semibold text-[#7557F5] hover:bg-[#7557F5] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7557F5]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E6E2F8] px-4 py-2.5 text-sm font-medium text-[#202033] hover:border-[#7557F5] hover:text-[#7557F5] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
