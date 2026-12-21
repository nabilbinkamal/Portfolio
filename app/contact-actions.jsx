'use client';

import { useState } from 'react';
import { FIVERR_URL, WHATSAPP_DISPLAY, WHATSAPP_URL } from './data';

export default function ContactActions() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(WHATSAPP_DISPLAY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <div className="contact-actions">
        <a
          className="button-primary"
          href={WHATSAPP_URL}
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

      <dl className="contact-meta">
        <div>
          <dt>WhatsApp</dt>
          <dd className="contact-phone-row">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              {WHATSAPP_DISPLAY}
            </a>
            <button
              type="button"
              className="copy-pill"
              onClick={handleCopy}
              aria-live="polite"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </dd>
        </div>
        <div>
          <dt>Fiverr</dt>
          <dd>
            <a href={FIVERR_URL} target="_blank" rel="noopener noreferrer">
              fiverr.com/nabil_bin_kamal
            </a>
          </dd>
        </div>
        <div>
          <dt>Based in</dt>
          <dd>Bangladesh</dd>
        </div>
      </dl>
    </>
  );
}
