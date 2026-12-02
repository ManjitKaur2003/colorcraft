'use client';

import { getColorDna, getColorHarmonies } from '@/utils/colorUtils';

function CircularGauge({ label, valueText, percent, accentHex }) {
  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const dashOffset = circumference * (1 - clamped / 100);

  return (
    <div className="dna-gauge-item">
      <div className="dna-gauge-ring">
        <svg width="40" height="40" viewBox="0 0 40 40">
          <circle
            cx="20"
            cy="20"
            r={radius}
            fill="none"
            stroke="var(--ring-track)"
            strokeWidth="3.5"
          />
          <circle
            cx="20"
            cy="20"
            r={radius}
            fill="none"
            stroke={accentHex}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 20 20)"
          />
        </svg>
      </div>
      <div className="dna-gauge-text">
        <span className="dna-gauge-label">{label}</span>
        <span className="dna-gauge-val">{valueText}</span>
      </div>
    </div>
  );
}

export default function InspectorPanel({
  focusedHex,
  shades,
  onCopyHex,
  onApplyHarmonyHex,
  onJumpToStudio,
}) {
  const dna = getColorDna(focusedHex);
  const harmonies = getColorHarmonies(focusedHex);

  const shadeDark = shades[1]?.hex || dna.hex;
  const shadeBase = shades[3]?.hex || dna.hex;
  const shadeMidLight = shades[4]?.hex || dna.hex;
  const shadeLight = shades[6]?.hex || '#E0E7FF';
  const shadeLightest = shades[7]?.hex || '#F5F3FF';

  return (
    <aside className="inspector-column" aria-label="Color details and live preview">
      {/* 1. Color DNA */}
      <section className="glass-card inspector-card">
        <div className="inspector-card-head">
          <span className="inspector-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m2 22 1-1h3l9-9" />
              <path d="M3 21v-3l9-9" />
              <path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" />
            </svg>
          </span>
          <h3 className="inspector-title">Color DNA</h3>
        </div>

        <div className="dna-top-row">
          <button
            type="button"
            className="dna-swatch-btn"
            style={{ backgroundColor: dna.hex }}
            onClick={() => onCopyHex(dna.hex)}
            title={`Copy ${dna.hex}`}
          />
          <span className="dna-hex-readout">{dna.hex}</span>

          <div className="dna-metric-col">
            <span className="dna-metric-label">RGB</span>
            <span className="dna-metric-val">{dna.rgbText}</span>
          </div>
          <div className="dna-metric-col">
            <span className="dna-metric-label">HSL</span>
            <span className="dna-metric-val">{dna.hslText}</span>
          </div>
        </div>

        <div className="dna-gauges-row">
          <CircularGauge
            label="Hue"
            valueText={`${dna.hsl.h}°`}
            percent={(dna.hsl.h / 360) * 100}
            accentHex={dna.hex}
          />
          <CircularGauge
            label="Saturation"
            valueText={`${dna.hsl.s}%`}
            percent={dna.hsl.s}
            accentHex={dna.hex}
          />
          <CircularGauge
            label="Lightness"
            valueText={`${dna.hsl.l}%`}
            percent={dna.hsl.l}
            accentHex={dna.hex}
          />
        </div>
      </section>

      {/* 2. Color Harmony */}
      <section id="harmony-section" className="glass-card inspector-card">
        <div className="inspector-card-head">
          <span className="inspector-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="12" r="5" />
              <circle cx="15" cy="12" r="5" />
            </svg>
          </span>
          <h3 className="inspector-title">Color Harmony</h3>
        </div>

        <div className="harmony-groups-grid">
          {harmonies.map((group) => (
            <div key={group.id} className="harmony-group">
              <div className="harmony-dots-cluster">
                {group.colors.map((hex, i) => (
                  <button
                    key={`${group.id}-${hex}-${i}`}
                    type="button"
                    className="harmony-dot"
                    style={{ backgroundColor: hex }}
                    onClick={() => onApplyHarmonyHex(hex)}
                    title={`Click to explore ${hex}`}
                    aria-label={`${group.label} color ${hex}`}
                  />
                ))}
              </div>
              <span className="harmony-label">{group.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Live Preview */}
      <section className="glass-card inspector-card">
        <div className="inspector-card-head inspector-head-split">
          <div className="inspector-head-left">
            <span className="inspector-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="14" x="2" y="3" rx="2" />
                <line x1="8" x2="16" y1="21" y2="21" />
                <line x1="12" x2="12" y1="17" y2="21" />
              </svg>
            </span>
            <h3 className="inspector-title">Live Preview</h3>
          </div>

          <button
            type="button"
            className="preview-expand-btn"
            onClick={onJumpToStudio}
            title="Open Color Studio"
            aria-label="Open Color Studio"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 3h6v6" />
              <path d="M10 14 21 3" />
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            </svg>
          </button>
        </div>

        <div
          className="live-preview-card"
          style={{
            background: `linear-gradient(155deg, #FFFFFF 0%, ${shadeLightest} 100%)`,
          }}
        >
          <div className="lp-nav">
            <div className="lp-brand">
              <span
                className="lp-brand-dot"
                style={{ backgroundColor: shadeBase }}
              />
              <span>ColorCraft</span>
            </div>
            <div className="lp-links">
              <span>Home</span>
              <span>About</span>
              <span>Services</span>
            </div>
          </div>

          <div className="lp-body">
            <div className="lp-copy">
              <h4>Bring Your Ideas to Life</h4>
              <p>A creative design powered by your selected color.</p>
              <button
                type="button"
                className="lp-cta-btn"
                style={{
                  background: `linear-gradient(135deg, ${shadeBase} 0%, ${shadeDark} 100%)`,
                }}
                onClick={() => onCopyHex(shadeBase)}
              >
                Get Started →
              </button>
            </div>

            <div className="lp-art" aria-hidden="true">
              <svg viewBox="0 0 120 96" className="lp-art-svg">
                <defs>
                  <linearGradient id="lpSky" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={shadeLight} />
                    <stop offset="100%" stopColor={shadeMidLight} />
                  </linearGradient>
                </defs>
                <rect width="120" height="96" rx="12" fill="url(#lpSky)" />
                <circle cx="88" cy="24" r="10" fill={shadeLightest} opacity="0.85" />
                <path
                  d="M0 72 L36 38 L66 64 L92 42 L120 68 L120 96 L0 96 Z"
                  fill={shadeBase}
                />
                <path
                  d="M0 82 L44 58 L82 78 L120 62 L120 96 L0 96 Z"
                  fill={shadeDark}
                  opacity="0.85"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </aside>
  );
}
