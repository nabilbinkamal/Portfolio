'use client';

import { useState } from 'react';
import { projects, spotlights } from './data';
import ProjectPreview from './project-preview';

export default function SpotlightSection() {
  const [selectedId, setSelectedId] = useState(spotlights[0].id);
  const currentIndex = Math.max(
    0,
    spotlights.findIndex((item) => item.id === selectedId),
  );
  const current = spotlights[currentIndex] ?? spotlights[0];
  const matchedProject = projects.find((item) => item.id === current.id) ?? projects[1];

  function handleTabKeyDown(event, index) {
    let nextIndex = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % spotlights.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + spotlights.length) % spotlights.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = spotlights.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const nextItem = spotlights[nextIndex];
    setSelectedId(nextItem.id);
    document.getElementById(`tab-${nextItem.id}`)?.focus();
  }

  return (
    <section className="section spotlight-section" id="spotlight" aria-labelledby="spotlight-title">
      <div className="section-shell">
        <div className="spotlight-top">
          <div className="section-title-group" data-anim="mask-up">
            <p className="section-label">Closer look</p>
            <h2 id="spotlight-title">Inside two builds.</h2>
          </div>

          <div
            className="spotlight-tabs"
            role="tablist"
            aria-label="Choose a featured project"
            data-anim="fade-up"
            data-delay="1"
          >
            <span
              className="spotlight-tab-indicator"
              aria-hidden="true"
              style={{ transform: `translateX(${currentIndex * 100}%)` }}
            />
            {spotlights.map((item, index) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  id={`tab-${item.id}`}
                  role="tab"
                  type="button"
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  aria-controls={`panel-${item.id}`}
                  className={active ? 'is-active' : undefined}
                  onClick={() => setSelectedId(item.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={current.id}
          id={`panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          className="spotlight-panel is-switching"
          data-anim="rise-scale"
        >
          <div className="spotlight-copy">
            <p className="spotlight-role">{current.role}</p>
            <h3>{current.label}</h3>
            <p className="spotlight-summary">{current.summary}</p>

            <dl className="spotlight-details">
              {current.details.map((detail) => (
                <div key={detail.label}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.value}</dd>
                </div>
              ))}
            </dl>

            <a
              className="button-secondary"
              href={current.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open {current.domain}
            </a>
          </div>

          <div className="spotlight-media-wrap">
            <ProjectPreview project={matchedProject} size="spotlight" />
          </div>
        </div>
      </div>
    </section>
  );
}
