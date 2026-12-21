'use client';

import { useState } from 'react';
import { projects } from './data';

export default function WorkSection() {
  const [viewMode, setViewMode] = useState('gallery');

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="section-shell">
        <div className="section-head" data-reveal>
          <div className="section-title-group">
            <p className="section-label">Selected work</p>
            <h2 id="work-title">Live websites &amp;&nbsp;platforms.</h2>
          </div>

          <div className="work-head-aside">
            <p className="section-intro">
              Four real builds shipped for clothing brands, a gaming community, and a gadget store.
            </p>
            <div className="view-switch" role="group" aria-label="Choose project view">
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
        </div>

        {viewMode === 'gallery' ? (
          <div className="work-gallery">
            {projects.map((project, index) => (
              <article
                key={project.id}
                className={`project-item project-item--${project.layout}`}
                data-reveal
              >
                <a
                  className="project-media-link"
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.name} (${project.domain})`}
                >
                  <div className="project-media">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width="1344"
                      height="756"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </a>

                <div className="project-body">
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span className="project-year">{project.year}</span>
                  </div>

                  <h3>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.name}
                    </a>
                  </h3>

                  <p className="project-summary">{project.summary}</p>

                  <div className="project-footer">
                    <span className="project-domain">{project.domain}</span>
                    <a
                      className="text-link"
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit site
                    </a>
                  </div>

                  {index === 0 || index === 3 ? (
                    <ul className="project-tags" aria-label={`${project.name} highlights`}>
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="work-index" role="region" aria-label="Project index">
            <div className="work-index-head" aria-hidden="true">
              <span>Project</span>
              <span>Type</span>
              <span>Domain</span>
              <span>Link</span>
            </div>
            <ul>
              {projects.map((project) => (
                <li key={project.id}>
                  <a
                    className="work-index-row"
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="work-index-name">{project.name}</span>
                    <span className="work-index-category">{project.category}</span>
                    <span className="work-index-domain">{project.domain}</span>
                    <span className="text-link">Visit site</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
