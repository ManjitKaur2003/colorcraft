'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import ColorSelector from '@/components/ColorSelector';
import ShadeExpansion from '@/components/ShadeExpansion';
import InspectorPanel from '@/components/InspectorPanel';
import ObjectChatStudio from '@/components/ObjectChatStudio';
import ColorPicker from '@/components/ColorPicker';
import Favorites from '@/components/Favorites';
import Footer from '@/components/Footer';
import {
  PRESET_COLORS,
  MOOD_BOARDS,
  generateShades,
  normalizeHex,
} from '@/utils/colorUtils';

const STORAGE_KEYS = {
  favorites: 'colorcraft_favorites_v1',
  recent: 'colorcraft_recent_v1',
  darkMode: 'colorcraft_dark_mode_v2',
};

export default function HomePage() {
  const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0]);
  const [focusedShadeIndex, setFocusedShadeIndex] = useState(3);
  const [activeBrushHex, setActiveBrushHex] = useState(PRESET_COLORS[0].hex);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isCustomOpen, setIsCustomOpen] = useState(false);
  const [animationCycle, setAnimationCycle] = useState(0);
  const [activeTab, setActiveTab] = useState('generator');
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [recentColors, setRecentColors] = useState(PRESET_COLORS.slice(0, 4));
  const [toast, setToast] = useState(null);

  const hasHydratedRef = useRef(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      const savedDark = localStorage.getItem(STORAGE_KEYS.darkMode);
      if (savedDark === 'false') {
        setDarkMode(false);
      }

      const savedFavs = localStorage.getItem(STORAGE_KEYS.favorites);
      if (savedFavs) {
        const parsedFavs = JSON.parse(savedFavs);
        if (Array.isArray(parsedFavs)) {
          setFavorites(parsedFavs);
        }
      }

      const savedRecent = localStorage.getItem(STORAGE_KEYS.recent);
      if (savedRecent) {
        const parsedRecent = JSON.parse(savedRecent);
        if (Array.isArray(parsedRecent) && parsedRecent.length > 0) {
          setRecentColors(parsedRecent);
        }
      }
    } catch {
      // Ignore malformed storage data
    } finally {
      hasHydratedRef.current = true;
    }

    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!hasHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.darkMode, String(darkMode));
    } catch {
      // Ignore storage quota errors
    }
  }, [darkMode]);

  useEffect(() => {
    if (!hasHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    if (!hasHydratedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentColors));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentColors]);

  const showToast = useCallback((message, swatchHex = null) => {
    setToast({ message, swatchHex, id: Date.now() });
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2200);
  }, []);

  const pushRecentColor = useCallback((colorObj) => {
    const normalized = normalizeHex(colorObj.hex);
    if (!normalized) return;

    setRecentColors((prev) => {
      const filtered = prev.filter(
        (item) => item.hex.toUpperCase() !== normalized
      );
      return [
        { id: colorObj.id || normalized, name: colorObj.name, hex: normalized },
        ...filtered,
      ].slice(0, 6);
    });
  }, []);

  const writeClipboard = useCallback(async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  }, []);

  const handleCopyText = useCallback(
    async (text, swatchHex = null) => {
      const ok = await writeClipboard(text);
      if (ok) {
        showToast(`Color copied successfully! (${text})`, swatchHex);
      }
      return ok;
    },
    [writeClipboard, showToast]
  );

  const handleCopyAll = useCallback(
    async (shadesList) => {
      const payload = shadesList.map((shade) => shade.hex).join('\n');
      const ok = await writeClipboard(payload);
      if (ok) {
        showToast(
          'Color copied successfully! All 8 HEX codes copied.',
          selectedColor?.hex
        );
      }
    },
    [writeClipboard, showToast, selectedColor]
  );

  const currentShades = generateShades(selectedColor?.hex || '#7C3AED');
  const focusedShade = currentShades[focusedShadeIndex] || currentShades[3];

  const handleSelectPresetColor = useCallback(
    (color) => {
      const isSameActive =
        isExpanded &&
        !isCustomOpen &&
        selectedColor &&
        selectedColor.hex.toUpperCase() === color.hex.toUpperCase() &&
        selectedColor.id === color.id;

      if (isSameActive) {
        setIsExpanded(false);
        return;
      }

      setIsCustomOpen(false);
      setSelectedColor(color);
      setFocusedShadeIndex(3);
      setActiveBrushHex(color.hex);
      setIsExpanded(true);
      setAnimationCycle((prev) => prev + 1);
      pushRecentColor(color);
    },
    [isExpanded, isCustomOpen, selectedColor, pushRecentColor]
  );

  const handleFocusShade = useCallback(
    (index) => {
      setFocusedShadeIndex(index);
      const targetShade = currentShades[index];
      if (targetShade) {
        setActiveBrushHex(targetShade.hex);
      }
    },
    [currentShades]
  );

  const handleStepShade = useCallback(
    (delta) => {
      setFocusedShadeIndex((prev) => {
        const next = (prev + delta + currentShades.length) % currentShades.length;
        const target = currentShades[next];
        if (target) setActiveBrushHex(target.hex);
        return next;
      });
    },
    [currentShades]
  );

  const handleSelectCustomColor = useCallback(
    (hex, label = 'Custom Color', shouldScrollAndRecord = false) => {
      const normalized = normalizeHex(hex);
      if (!normalized) return;

      const matchingPreset = PRESET_COLORS.find(
        (preset) => preset.hex.toUpperCase() === normalized
      );

      const nextColor = matchingPreset || {
        id: `custom-${normalized}`,
        name: label,
        hex: normalized,
      };

      setSelectedColor(nextColor);
      setFocusedShadeIndex(3);
      setActiveBrushHex(normalized);
      if (!isExpanded || shouldScrollAndRecord) {
        setAnimationCycle((prev) => prev + 1);
      }
      setIsExpanded(true);

      if (shouldScrollAndRecord) {
        pushRecentColor(nextColor);
      }
    },
    [pushRecentColor, isExpanded]
  );

  const handleSelectExtraColor = useCallback(
    (colorObj) => {
      const normalized = normalizeHex(colorObj.hex);
      if (!normalized) return;

      const nextColor = {
        id: colorObj.id || `extra-${normalized}`,
        name: colorObj.name,
        hex: normalized,
      };

      setSelectedColor(nextColor);
      setFocusedShadeIndex(3);
      setActiveBrushHex(normalized);
      setIsExpanded(true);
      setAnimationCycle((prev) => prev + 1);
      pushRecentColor(nextColor);
    },
    [pushRecentColor]
  );

  const isCurrentSaved = Boolean(
    selectedColor &&
      favorites.some(
        (fav) => fav.hex.toUpperCase() === selectedColor.hex.toUpperCase()
      )
  );

  const handleSavePalette = useCallback(() => {
    if (!selectedColor) return;
    const normalized = normalizeHex(selectedColor.hex);
    if (!normalized) return;

    const alreadySaved = favorites.some(
      (fav) => fav.hex.toUpperCase() === normalized
    );

    if (alreadySaved) {
      showToast(
        `${selectedColor.name} (${normalized}) is already in Favorites.`,
        normalized
      );
      return;
    }

    const newFav = {
      id: selectedColor.id || normalized,
      name: selectedColor.name,
      hex: normalized,
      savedAt: Date.now(),
    };

    setFavorites((prev) => [newFav, ...prev]);
    showToast(`Saved ${selectedColor.name} palette to Favorites!`, normalized);
  }, [selectedColor, favorites, showToast]);

  const handleRemoveFavorite = useCallback(
    (hex) => {
      const normalized = normalizeHex(hex);
      setFavorites((prev) =>
        prev.filter((item) => item.hex.toUpperCase() !== normalized)
      );
      showToast(`Removed ${normalized} from Favorites.`);
    },
    [showToast]
  );

  const handleSelectBrush = useCallback(
    (hex) => {
      const normalized = normalizeHex(hex);
      if (!normalized) return;
      setActiveBrushHex(normalized);
      const matchIdx = currentShades.findIndex(
        (s) => s.hex.toUpperCase() === normalized
      );
      if (matchIdx >= 0) {
        setFocusedShadeIndex(matchIdx);
      }
      showToast(`Brush set to ${normalized}`, normalized);
    },
    [currentShades, showToast]
  );

  const scrollToElement = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigate = useCallback(
    (tabId) => {
      setActiveTab(tabId);
      setMobileMenuOpen(false);
      const sectionMap = {
        generator: 'explore-section',
        explore: 'explore-section',
        harmony: 'harmony-section',
        moodboards: 'moodboards-section',
        favorites: 'favorites-section',
        history: 'recent-section',
        studio: 'studio-section',
      };
      const targetId = sectionMap[tabId];
      if (targetId) scrollToElement(targetId);
    },
    [scrollToElement]
  );

  const handleOpenStudio = useCallback(() => {
    setActiveTab('studio');
    setMobileMenuOpen(false);
    scrollToElement('studio-section');
    setTimeout(() => {
      const inputEl = document.getElementById('object-chat-input');
      if (inputEl) inputEl.focus({ preventScroll: true });
    }, 350);
  }, [scrollToElement]);

  const handleToggleCustom = useCallback(() => {
    setIsCustomOpen((prev) => !prev);
    setTimeout(() => {
      const el = document.getElementById('custom-hex-input');
      if (el) el.focus({ preventScroll: true });
    }, 150);
  }, []);

  return (
    <div className={`studio-app-shell ${darkMode ? 'theme-dark' : 'theme-light'}`}>
      <div className="ambient-glow ambient-glow-tl" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-br" aria-hidden="true" />

      <div className={`sidebar-drawer-backdrop ${mobileMenuOpen ? 'is-open' : ''}`} onClick={() => setMobileMenuOpen(false)} />

      <div className={`sidebar-wrapper ${mobileMenuOpen ? 'is-mobile-open' : ''}`}>
        <Sidebar
          activeTab={activeTab}
          onNavigate={handleNavigate}
          onOpenStudio={handleOpenStudio}
          favoritesCount={favorites.length}
        />
      </div>

      <div className="workspace-column">
        <Navbar
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((prev) => !prev)}
          onOpenSearch={handleToggleCustom}
          onOpenMenu={() => setMobileMenuOpen((prev) => !prev)}
          onOpenStudio={handleOpenStudio}
        />

        <div className="workspace-grid">
          <main className="center-stage">
            <section id="explore-section" aria-labelledby="explore-heading">
              <div className="hero-header">
                <h1 id="explore-heading" className="hero-title">
                  Explore <span className="hero-accent">Shades</span> &amp; More
                </h1>
                <p className="hero-subtitle">
                  Select a color to reveal its beautiful shades, details and design
                  preview.
                </p>
              </div>

              <ColorSelector
                colors={PRESET_COLORS}
                selectedColor={selectedColor}
                isExpanded={isExpanded}
                isCustomActive={isCustomOpen}
                onSelectColor={handleSelectPresetColor}
                onToggleCustom={handleToggleCustom}
              />

              {isCustomOpen ? (
                <div className="custom-popover-wrap">
                  <ColorPicker
                    selectedColor={selectedColor}
                    onSelectCustomColor={handleSelectCustomColor}
                    onCopyHex={(hex) => handleCopyText(hex, hex)}
                  />
                </div>
              ) : null}

              <ShadeExpansion
                selectedColor={selectedColor}
                shades={currentShades}
                focusedIndex={focusedShadeIndex}
                onFocusShade={handleFocusShade}
                onStepShade={handleStepShade}
                isExpanded={isExpanded}
                animationCycle={animationCycle}
                onCollapse={() => setIsExpanded(false)}
                onCopyText={handleCopyText}
                onCopyAll={handleCopyAll}
                onSavePalette={handleSavePalette}
                isCurrentSaved={isCurrentSaved}
                activeBrushHex={activeBrushHex}
              />
            </section>

            {/* Bottom Dual Cards: Recent Colors + Mood Boards */}
            <div className="bottom-dual-row">
              <section
                id="recent-section"
                className="glass-card dual-card"
                aria-labelledby="recent-heading"
              >
                <div className="dual-card-head">
                  <span className="inspector-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </span>
                  <h2 id="recent-heading" className="dual-card-title">
                    Recent Colors
                  </h2>
                </div>

                <div className="recent-orbs-row">
                  {recentColors.slice(0, 5).map((item) => (
                    <button
                      key={`orb-${item.hex}`}
                      type="button"
                      className={`recent-orb-btn ${
                        selectedColor?.hex.toUpperCase() === item.hex.toUpperCase()
                          ? 'is-active'
                          : ''
                      }`}
                      style={{
                        background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.42), transparent 60%), ${item.hex}`,
                        boxShadow: `0 6px 18px -4px ${item.hex}99`,
                      }}
                      onClick={() => handleSelectExtraColor(item)}
                      title={`${item.name} (${item.hex})`}
                      aria-label={`Select recent color ${item.name} ${item.hex}`}
                    />
                  ))}
                </div>
              </section>

              <section
                id="moodboards-section"
                className="glass-card dual-card"
                aria-labelledby="moodboards-heading"
              >
                <div className="dual-card-head">
                  <span className="inspector-icon" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                    </svg>
                  </span>
                  <h2 id="moodboards-heading" className="dual-card-title">
                    Mood Boards
                  </h2>
                </div>

                <div className="mood-chips-row">
                  {MOOD_BOARDS.map((mood) => (
                    <button
                      key={mood.id}
                      type="button"
                      className={`mood-chip-btn ${
                        selectedColor?.hex.toUpperCase() === mood.hex.toUpperCase()
                          ? 'is-active'
                          : ''
                      }`}
                      onClick={() => handleSelectExtraColor(mood)}
                      title={`Load ${mood.label} mood (${mood.hex})`}
                    >
                      <span
                        className="mood-dot"
                        style={{ backgroundColor: mood.hex }}
                        aria-hidden="true"
                      />
                      <span>{mood.label}</span>
                    </button>
                  ))}
                </div>
              </section>
            </div>

            {/* Object Prompt Chat & Coloring Studio + Favorites */}
            <div className="studio-lower-stack">
              <ObjectChatStudio
                selectedColor={selectedColor}
                shades={currentShades}
                activeBrushHex={activeBrushHex}
                onSelectBrush={handleSelectBrush}
                onSwitchPaletteColor={handleSelectPresetColor}
                onNotify={showToast}
              />

              <Favorites
                favorites={favorites}
                onLoadFavorite={handleSelectExtraColor}
                onRemoveFavorite={handleRemoveFavorite}
                onSaveCurrent={handleSavePalette}
              />
            </div>

            <Footer />
          </main>

          <InspectorPanel
            focusedHex={focusedShade?.hex || selectedColor?.hex || '#7C3AED'}
            shades={currentShades}
            onCopyHex={(hex) => handleCopyText(hex, hex)}
            onApplyHarmonyHex={(hex) =>
              handleSelectExtraColor({ name: 'Harmony', hex })
            }
            onJumpToStudio={handleOpenStudio}
          />
        </div>
      </div>

      {toast ? (
        <div key={toast.id} className="toast-banner" role="status" aria-live="polite">
          {toast.swatchHex ? (
            <span
              className="toast-swatch"
              style={{ backgroundColor: toast.swatchHex }}
              aria-hidden="true"
            />
          ) : null}
          <span>{toast.message}</span>
        </div>
      ) : null}
    </div>
  );
}
