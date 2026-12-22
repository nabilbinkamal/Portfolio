export default function ProjectPreview({ project, priority = false, size = 'card' }) {
  const { id, domain, image, imageAlt, previewMode } = project;
  const imgWidth = id === 'arham-clothing' ? 1280 : 1344;
  const imgHeight = id === 'arham-clothing' ? 800 : 756;
  const isLive = previewMode === 'live-capture';

  return (
    <div className={`browser-frame browser-frame--${size}`}>
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">{domain}</span>
        <span className={`browser-status${isLive ? ' is-live' : ''}`}>
          {isLive ? <i className="live-dot" /> : null}
          {isLive ? 'Live' : 'Preview'}
        </span>
      </div>

      <div className="browser-viewport">
        <img
          src={image}
          alt={imageAlt}
          width={imgWidth}
          height={imgHeight}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />

        {id === 'desk-kingdom' ? (
          <div className="mock-overlay mock-overlay--desk" aria-hidden="true">
            <div className="mock-nav">
              <span className="mock-brand">Desk Kingdom</span>
              <span className="mock-links">
                <span>Admins</span>
                <span>Moderators</span>
                <span>Verify</span>
              </span>
            </div>
            <div className="mock-hero">
              <span className="mock-tag">eFootball Mobile Marketplace</span>
              <strong className="mock-title">THE PITCH IS STILL OURS</strong>
              <div className="mock-stats">
                <span>260K+ Help Desk</span>
                <span>205K+ Brand Desk</span>
              </div>
              <span className="mock-pill mock-pill--green">Verify Midman</span>
            </div>
          </div>
        ) : null}

        {id === 'aureon' ? (
          <div className="mock-overlay mock-overlay--aureon" aria-hidden="true">
            <div className="mock-nav">
              <span className="mock-brand mock-brand--caps">AUREON</span>
              <span className="mock-links">
                <span>Shop</span>
                <span>Wishlist</span>
                <span>Track Order</span>
              </span>
            </div>
            <div className="mock-hero">
              <span className="mock-tag">Minimalist Monochrome</span>
              <strong className="mock-title">2026 COLLECTION</strong>
              <span className="mock-sub">Cash on Delivery · Nationwide</span>
              <span className="mock-pill mock-pill--light">Shop Now</span>
            </div>
          </div>
        ) : null}

        {id === 'blackhole-gadget' ? (
          <div className="mock-overlay mock-overlay--gadget" aria-hidden="true">
            <div className="mock-nav">
              <span className="mock-brand mock-brand--caps">BLACK HOLE</span>
              <span className="mock-links">
                <span>Audio</span>
                <span>Power</span>
                <span>Wearables</span>
              </span>
            </div>
            <div className="mock-hero">
              <span className="mock-tag">The Collection</span>
              <strong className="mock-title">Gear for what’s next.</strong>
              <span className="mock-sub">Guest Checkout · Cash on Delivery</span>
              <span className="mock-pill mock-pill--gold">Browse Collection</span>
            </div>
          </div>
        ) : null}

        {size === 'card' ? (
          <span className="preview-hover-cue" aria-hidden="true">
            View case study →
          </span>
        ) : null}

        <span className="browser-sheen" aria-hidden="true" />
      </div>
    </div>
  );
}
