'use client';

import { useState } from 'react';
import { buildWhatsAppUrl, services } from './data';

export default function ServicesSection() {
  const [openId, setOpenId] = useState(services[0].id);

  function toggleService(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section className="section services-section" id="services" aria-labelledby="services-title">
      <div className="section-shell">
        <div className="section-head">
          <div className="section-title-group" data-anim="mask-up">
            <p className="section-label">Services</p>
            <h2 id="services-title">What I build.</h2>
          </div>
          <p className="section-intro" data-anim="fade-up" data-delay="1">
            Tap any service to see what is included and start a quick WhatsApp message for that
            exact build.
          </p>
        </div>

        <ul className="ledger-list services-list">
          {services.map((service, i) => {
            const expanded = openId === service.id;
            return (
              <li
                key={service.id}
                className={`ledger-item${expanded ? ' is-open' : ''}`}
                data-anim="ledger-in"
                data-delay={String(i)}
              >
                <button
                  type="button"
                  className="ledger-trigger"
                  aria-expanded={expanded}
                  aria-controls={`service-panel-${service.id}`}
                  onClick={() => toggleService(service.id)}
                >
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <span className="ledger-meta-wrap">
                    <span className="ledger-meta">{service.scope}</span>
                    <span className="ledger-toggle" aria-hidden="true">
                      {expanded ? '−' : '+'}
                    </span>
                  </span>
                </button>

                <div
                  id={`service-panel-${service.id}`}
                  className="ledger-panel"
                  hidden={!expanded}
                >
                  <div className="ledger-panel-inner">
                    <ul className="service-deliverables">
                      {service.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <a
                      className="text-link"
                      href={buildWhatsAppUrl(service.inquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ask about this on WhatsApp
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
