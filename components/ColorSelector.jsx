'use client';

export default function ColorSelector({
  colors,
  selectedColor,
  isExpanded,
  isCustomActive,
  onSelectColor,
  onToggleCustom,
}) {
  return (
    <div className="color-selector-strip" role="list" aria-label="Base colors">
      {colors.map((color) => {
        const isSelected =
          isExpanded &&
          !isCustomActive &&
          selectedColor &&
          selectedColor.hex.toUpperCase() === color.hex.toUpperCase() &&
          selectedColor.id === color.id;

        return (
          <button
            key={color.id}
            type="button"
            role="listitem"
            className={`glossy-color-tile ${isSelected ? 'is-selected' : ''}`}
            style={{
              '--tile-hex': color.hex,
            }}
            onClick={() => onSelectColor(color)}
            aria-pressed={isSelected}
            aria-label={`${color.name} ${color.hex}`}
          >
            <span
              className="glossy-tile-surface"
              style={{ backgroundColor: color.hex }}
              aria-hidden="true"
            >
              <span className="glossy-wave-overlay" />
              {isSelected ? (
                <span className="tile-check-badge">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
              ) : null}
            </span>
            <span className="glossy-tile-label">{color.name}</span>
          </button>
        );
      })}

      <button
        type="button"
        role="listitem"
        className={`glossy-color-tile is-custom-tile ${isCustomActive ? 'is-selected' : ''}`}
        style={{
          '--tile-hex': isCustomActive && selectedColor ? selectedColor.hex : '#8B5CF6',
        }}
        onClick={onToggleCustom}
        aria-pressed={isCustomActive}
        aria-label="Custom color picker"
      >
        <span className="glossy-tile-surface is-custom-surface">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m2 22 1-1h3l9-9" />
            <path d="M3 21v-3l9-9" />
            <path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" />
          </svg>
        </span>
        <span className="glossy-tile-label">Custom</span>
      </button>
    </div>
  );
}
