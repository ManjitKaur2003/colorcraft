'use client';

import ShadeRow from './ShadeRow';
import { getColorDna } from '@/utils/colorUtils';

export default function ShadeExpansion({
  selectedColor,
  shades,
  focusedIndex,
  onFocusShade,
  onStepShade,
  isExpanded,
  animationCycle,
  onCollapse,
  onCopyText,
  onCopyAll,
  onSavePalette,
  isCurrentSaved,
  activeBrushHex,
}) {
  if (!selectedColor) return null;

  const focusedShade = shades[focusedIndex] || shades[3] || shades[0];
  const dna = getColorDna(focusedShade.hex);

  return (
    <section
      className={`expansion-outer ${isExpanded ? 'is-open' : ''}`}
      aria-hidden={!isExpanded}
      aria-label={`${selectedColor.name} floating color shades`}
    >
      <div className="expansion-inner">
        <div className="floating-stage-wrap">
          <div className="floating-stage-topbar">
            <div className="floating-stage-title-group">
              <span
                className="floating-stage-dot"
                style={{ backgroundColor: selectedColor.hex }}
              />
              <span className="floating-stage-title">
                {selectedColor.name} Shades
              </span>
              <span className="floating-stage-hex">{selectedColor.hex}</span>
            </div>

            <button
              type="button"
              className="stage-collapse-pill"
              onClick={onCollapse}
              title="Collapse shade panels"
            >
              <span>Collapse</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
            </button>
          </div>

          <div className="floating-pillars-stage">
            <button
              type="button"
              className="stage-arrow-btn"
              onClick={() => onStepShade(-1)}
              aria-label="Previous shade"
              title="Previous shade"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <div className="pillars-floor-wrap">
              <div
                className="pillars-floor-glow"
                style={{
                  background: `radial-gradient(ellipse at center, ${focusedShade.hex}66 0%, ${focusedShade.hex}18 48%, transparent 74%)`,
                }}
                aria-hidden="true"
              />

              <div
                key={`${selectedColor.hex}-${animationCycle}`}
                className="shade-pillars-row"
              >
                {shades.map((shade) => (
                  <ShadeRow
                    key={`${shade.name}-${shade.hex}`}
                    shade={shade}
                    selectedColorName={selectedColor.name}
                    focusedIndex={focusedIndex}
                    isActiveBrush={
                      Boolean(activeBrushHex) &&
                      activeBrushHex.toUpperCase() === shade.hex.toUpperCase()
                    }
                    onFocusShade={onFocusShade}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              className="stage-arrow-btn"
              onClick={() => onStepShade(1)}
              aria-label="Next shade"
              title="Next shade"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <div className="action-dock" role="toolbar" aria-label="Color copy and save actions">
            <button
              type="button"
              className="dock-btn"
              onClick={() => onCopyText(focusedShade.hex, focusedShade.hex)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="13" height="13" x="9" y="9" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span>Copy HEX</span>
            </button>

            <button
              type="button"
              className="dock-btn"
              onClick={() => onCopyText(dna.rgbCss, focusedShade.hex)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="7" height="7" x="3" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="14" rx="1" />
                <rect width="7" height="7" x="3" y="14" rx="1" />
              </svg>
              <span>Copy RGB</span>
            </button>

            <button
              type="button"
              className="dock-btn"
              onClick={() => onCopyText(dna.hslCss, focusedShade.hex)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
              </svg>
              <span>Copy HSL</span>
            </button>

            <button
              type="button"
              className="dock-btn"
              onClick={() => onCopyAll(shades)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" x2="12" y1="15" y2="3" />
              </svg>
              <span>Copy All</span>
            </button>

            <button
              type="button"
              className={`dock-btn ${isCurrentSaved ? 'is-saved' : ''}`}
              onClick={onSavePalette}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill={isCurrentSaved ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              <span>{isCurrentSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
