'use client';

import { useState } from 'react';
import { FIVERR_URL, buildWhatsAppUrl, inquiryPresets } from './data';

export default function ContactActions() {
  const [selectedId, setSelectedId] = useState(inquiryPresets[0].id);
  const current =
    inquiryPresets.find((preset) => preset.id === selectedId) ?? inquiryPresets[0];

  return (
    <div className="contact-planner">
      <div className="inquiry-chips" role="group" aria-label="Choose what you want to build">
        {inquiryPresets.map((preset) => {
          const active = preset.id === current.id;
          return (
            <button
              key={preset.id}
              type="button"
              className={`inquiry-chip${active ? ' is-active' : ''}`}
              aria-pressed={active}
              onClick={() => setSelectedId(preset.id)}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <p className="inquiry-preview" aria-live="polite">
        “{current.message}”
      </p>

      <div className="contact-actions">
        <a
          className="button-primary"
          href={buildWhatsAppUrl(current.message)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Message on WhatsApp
        </a>
        <a
          className="button-secondary"
          href={FIVERR_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Hire me on Fiverr
        </a>
      </div>
    </div>
  );
}
