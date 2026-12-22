'use client';

import { useEffect, useRef, useState } from 'react';
import { projects } from './data';
import ProjectPreview from './project-preview';

const filterOptions = [
  { id: 'all', label: 'All' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'community', label: 'Community' },
];

export default function WorkSection() {
  const [viewMode, setViewMode] = useState('gallery');
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);
  const [hoveredId, setHoveredId] = useState(projects[0].id);
  const lastTriggerRef = useRef(null);
  const closeBtnRef = useRef(null);

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((item) => item.filterGroup === filter);

  useEffect(() => {
    if (!visibleProjects.some((item) => item.id === hoveredId) && visibleProjects[0]) {
      setHoveredId(visibleProjects[0].id);
    }
  }, [filter, hoveredId, visibleProjects]);

  useEffect(() => {
    if (!activeProject) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
      } else if (event.key === 'ArrowRight') {
        stepModal(1);
      } else if (event.key === 'ArrowLeft') {
        stepModal(-1);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  function openModal(project, triggerEl) {
    lastTriggerRef.current = triggerEl;
    setActiveProject(project);
  }

  function closeModal() {
    setActiveProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }

  function stepModal(delta) {
    if (!activeProject) return;
    const idx = projects.findIndex((item) => item.id === activeProject.id);
    const next = projects[(idx + delta + projects.length) % projects.length];
    if (next) setActiveProject(next);
  }

  function handleTiltMove(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    card.style.setProperty('--mx', `${x * 100}%`);
    card.style.setProperty('--my', `${y * 100}%`);
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 5.5}deg`);
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 5.5}deg`);
  }

  function handleTiltReset(event) {
    const card = event.currentTarget;
    card.style.removeProperty('--tilt-x');
    card.style.removeProperty('--tilt-y');
    card.style.removeProperty('--mx');
    card.style.removeProperty('--my');
  }

  const hoveredProject =
    visibleProjects.find((item) => item.id === hoveredId) ?? visibleProjects[0] ?? projects[0];
  const activeIndex = activeProject
    ? projects.findIndex((item) => item.id === activeProject.id)
    : -1;

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="section-shell">
        <div className="section-head">
          <div className="section-title-group" data-anim="mask-up">
            <p className="section-label">Selected work</p>
            <h2 id="work-title">Live websites &amp;&nbsp;platforms.</h2>
          </div>

          <div className="work-head-aside" data-anim="fade-up" data-delay="1">
            <p className="section-intro">
              Click any project to inspect a closer preview, or open the live website directly.
            </p>
          </div>
        </div>

        <div className="work-toolbar" data-anim="fade-up" data-delay="1">
          <div className="filter-chips" role="group" aria-label="Filter projects by type">
            {filterOptions.map((option) => {
              const count =
                option.id === 'all'
                  ? projects.length
                  : projects.filter((item) => item.filterGroup === option.id).length;
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`filter-chip${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => setFilter(option.id)}
                >
                  <span>{option.label}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="view-switch" role="group" aria-label="Choose project view">
            <span
              className="view-switch-indicator"
              aria-hidden="true"
              style={{ transform: viewMode === 'index' ? 'translateX(100%)' : 'translateX(0%)' }}
            />
            <button
              type="button"
              className={viewMode === 'gallery' ? 'is-active' : undefined}
              aria-pressed={viewMode === 'gallery'}
              onClick={() => setViewMode('gallery')}
            >
              Gallery
            </button>
            <button
              type="button"
              className={viewMode === 'index' ? 'is-active' : undefined}
              aria-pressed={viewMode === 'index'}
              onClick={() => setViewMode('index')}
            >
              Index
            </button>
          </div>
        </div>

        {viewMode === 'gallery' ? (
          <div className="work-gallery">
            {visibleProjects.map((project, index) => {
              const isWide = filter === 'all' && (project.layout === 'wide-left' || project.layout === 'wide-right');
              const cardLayout = isWide ? project.layout : 'split';
              const cardAnim =
                cardLayout === 'wide-left'
                  ? 'card-left'
                  : cardLayout === 'wide-right'
                    ? 'card-right'
                    : index % 2 === 1
                      ? 'card-left'
                      : 'card-right';
              return (
                <article
                  key={project.id}
                  className={`project-card project-card--${cardLayout}`}
                  style={{ '--card-accent': project.accent }}
                  data-anim={cardAnim}
                  data-delay={cardLayout === 'split' ? String((index + 1) % 2) : '0'}
                  onPointerMove={handleTiltMove}
                  onPointerLeave={handleTiltReset}
                >
                  <button
                    type="button"
                    className="project-preview-trigger"
                    aria-label={`Open preview of ${project.name}`}
                    onClick={(event) => openModal(project, event.currentTarget)}
                  >
                    <ProjectPreview project={project} priority={index === 0} />
                  </button>

                  <div className="project-body">
                    <div className="project-meta">
                      <span>{project.category}</span>
                      <span className="project-year">{project.year}</span>
                    </div>

                    <h3>
                      <button
                        type="button"
                        className="project-title-button"
                        onClick={(event) => openModal(project, event.currentTarget)}
                      >
                        {project.name}
                      </button>
                    </h3>

                    <p className="project-summary">{project.summary}</p>

                    <ul className="project-tags" aria-label={`${project.name} highlights`}>
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="project-footer">
                      <button
                        type="button"
                        className="preview-chip"
                        onClick={(event) => openModal(project, event.currentTarget)}
                      >
                        Quick preview
                      </button>
                      <a
                        className="text-link"
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit site
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="work-index-layout">
            <div className="work-index" role="region" aria-label="Project index">
              <div className="work-index-head" aria-hidden="true">
                <span>Project</span>
                <span>Type</span>
                <span>Domain</span>
                <span>Action</span>
              </div>
              <ul>
                {visibleProjects.map((project) => (
                  <li key={project.id}>
                    <div
                      className={`work-index-row${hoveredId === project.id ? ' is-hovered' : ''}`}
                      onMouseEnter={() => setHoveredId(project.id)}
                      onFocus={() => setHoveredId(project.id)}
                    >
                      <button
                        type="button"
                        className="work-index-name-btn"
                        onClick={(event) => openModal(project, event.currentTarget)}
                      >
                        {project.name}
                      </button>
                      <span className="work-index-category">{project.category}</span>
                      <span className="work-index-domain">{project.domain}</span>
                      <a
                        className="text-link"
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit site
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="work-index-preview" aria-hidden="true">
              <ProjectPreview project={hoveredProject} size="compact" />
              <p>{hoveredProject.role}</p>
            </div>
          </div>
        )}
      </div>

      {activeProject ? (
        <div
          className="project-modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <div className="project-modal-head">
              <div>
                <p className="spotlight-role">{activeProject.role}</p>
                <h3 id="modal-project-title">{activeProject.name}</h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close"
                aria-label="Close project preview"
                onClick={closeModal}
              >
                Close
              </button>
            </div>

            <div className="project-modal-media">
              <ProjectPreview project={activeProject} size="modal" />
              <p className="preview-note">{activeProject.previewNote}</p>
            </div>

            <div className="project-modal-body">
              <dl className="modal-facts">
                <div>
                  <dt>Type</dt>
                  <dd>{activeProject.category}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{activeProject.year}</dd>
                </div>
                <div>
                  <dt>Domain</dt>
                  <dd>{activeProject.domain}</dd>
                </div>
              </dl>

              <p>{activeProject.fullStory}</p>
              <ul className="project-modal-tags" aria-label="Highlights">
                {activeProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="project-modal-actions">
                <a
                  className="button-primary"
                  href={activeProject.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open {activeProject.domain}
                </a>
                <a className="button-secondary" href="#contact" onClick={closeModal}>
                  Build something similar
                </a>
                <div className="modal-pager" role="group" aria-label="Switch project">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() => stepModal(-1)}
                  >
                    ← Prev
                  </button>
                  <span className="modal-count">
                    {activeIndex + 1} / {projects.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() => stepModal(1)}
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
