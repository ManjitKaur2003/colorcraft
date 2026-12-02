'use client';

export default function ShadeRow({
  shade,
  selectedColorName,
  focusedIndex,
  isActiveBrush,
  onFocusShade,
}) {
  const isFocused = shade.index === focusedIndex;
  const dist = Math.abs(shade.index - focusedIndex);

  const heightMap = [296, 258, 236, 214, 198, 188, 180, 174];
  const panelHeight = heightMap[Math.min(dist, heightMap.length - 1)];

  return (
    <button
      type="button"
      className={`shade-pillar ${isFocused ? 'is-focused' : ''} ${
        shade.isLight ? 'is-light-pillar' : 'is-dark-pillar'
      }`}
      style={{
        background: `linear-gradient(180deg, ${shade.hex} 0%, ${shade.hex} 100%)`,
        color: shade.textColor,
        height: `${panelHeight}px`,
        zIndex: 10 - dist,
        '--row-index': shade.index,
        '--pillar-hex': shade.hex,
      }}
      onClick={() => onFocusShade(shade.index)}
      aria-pressed={isFocused}
      title={`${shade.name}: ${shade.hex} (Click to inspect & use as brush)`}
    >
      {isFocused ? (
        <>
          <span className="pillar-check-circle" aria-hidden="true">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>

          <span className="pillar-focused-meta">
            <span className="pillar-focused-hex">{shade.hex}</span>
            <span className="pillar-focused-sub">
              {shade.isBase ? 'Base' : shade.name}
            </span>
            <span className="pillar-focused-family">{selectedColorName}</span>
            {isActiveBrush ? (
              <span className="pillar-brush-pill">Active Brush</span>
            ) : null}
          </span>
        </>
      ) : (
        <span className="pillar-vertical-hex">{shade.hex}</span>
      )}
    </button>
  );
}
