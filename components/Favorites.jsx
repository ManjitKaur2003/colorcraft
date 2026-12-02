'use client';

import { generateShades } from '@/utils/colorUtils';

export default function Favorites({
  favorites,
  onLoadFavorite,
  onRemoveFavorite,
  onSaveCurrent,
}) {
  return (
    <section id="favorites-section" className="panel-card">
      <div className="section-header-row">
        <div>
          <h2 className="section-title">Favorite Colors</h2>
          <p className="section-desc">
            Your saved color palettes stored locally in your browser.
          </p>
        </div>

        <button
          type="button"
          className="btn-outline-sm"
          onClick={onSaveCurrent}
        >
          + Save Current Color
        </button>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          No favorite palettes saved yet. Click <strong>Save Palette</strong> in
          the navbar or <strong>+ Save Current Color</strong> to bookmark your
          favorites.
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map((fav) => {
            const shades = generateShades(fav.hex);
            return (
              <article key={fav.hex} className="favorite-card">
                <div className="favorite-strip" aria-hidden="true">
                  {shades.map((shade) => (
                    <span
                      key={`${fav.hex}-${shade.name}`}
                      style={{ backgroundColor: shade.hex }}
                      title={`${shade.name}: ${shade.hex}`}
                    />
                  ))}
                </div>

                <div className="favorite-card-body">
                  <div>
                    <h3 className="favorite-title">{fav.name}</h3>
                    <span className="favorite-hex">{fav.hex}</span>
                  </div>

                  <div className="favorite-actions">
                    <button
                      type="button"
                      className="btn-outline-sm"
                      onClick={() => onLoadFavorite(fav)}
                    >
                      Load
                    </button>
                    <button
                      type="button"
                      className="btn-danger-sm"
                      onClick={() => onRemoveFavorite(fav.hex)}
                      aria-label={`Remove ${fav.name} from favorites`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
