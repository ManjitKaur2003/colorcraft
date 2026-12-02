'use client';

import { useState, useEffect } from 'react';
import { normalizeHex, generateShades } from '@/utils/colorUtils';

export default function ColorPicker({
  selectedColor,
  onSelectCustomColor,
  onCopyHex,
}) {
  const [hexInput, setHexInput] = useState(selectedColor?.hex || '#7C3AED');
  const [error, setError] = useState('');

  useEffect(() => {
    if (selectedColor?.hex) {
      setHexInput((prev) =>
        normalizeHex(prev) === selectedColor.hex.toUpperCase()
          ? prev
          : selectedColor.hex
      );
      setError('');
    }
  }, [selectedColor?.hex]);

  const activeNormalized =
    normalizeHex(hexInput) || selectedColor?.hex || '#7C3AED';
  const previewShades = generateShades(activeNormalized);

  const handleNativeColorChange = (e) => {
    const newHex = e.target.value.toUpperCase();
    setHexInput(newHex);
    setError('');
    onSelectCustomColor(newHex, 'Custom Color');
  };

  const handleTextChange = (e) => {
    const raw = e.target.value;
    setHexInput(raw);

    const cleaned = raw.trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
      setError('');
      onSelectCustomColor(`#${cleaned.toUpperCase()}`, 'Custom Color');
    } else if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
      setError('');
    } else if (raw.trim().length > 0 && !/^#?[0-9a-fA-F]{0,6}$/.test(raw.trim())) {
      setError('Enter a valid 3 or 6 digit HEX code (e.g. #7C3AED)');
    } else {
      setError('');
    }
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    const normalized = normalizeHex(hexInput);
    if (!normalized) {
      setError('Please enter a valid HEX code like #7C3AED');
      return;
    }
    setError('');
    setHexInput(normalized);
    onSelectCustomColor(normalized, 'Custom Color', true);
  };

  return (
    <section id="generator-section" className="panel-card">
      <div className="section-header-row">
        <div>
          <h2 className="section-title">Custom Color Generator</h2>
          <p className="section-desc">
            Pick any color or enter a HEX code to generate its 8 harmonious shades
            immediately.
          </p>
        </div>
      </div>

      <form className="picker-controls" onSubmit={handleApplySubmit}>
        <div className="picker-swatch-input-wrap">
          <input
            type="color"
            className="native-color-input"
            value={activeNormalized}
            onChange={handleNativeColorChange}
            aria-label="Pick a custom color"
            title="Choose custom color"
          />
        </div>

        <div className="hex-input-group">
          <label htmlFor="custom-hex-input" className="input-label">
            HEX Color Code
          </label>
          <div className="hex-input-row">
            <input
              id="custom-hex-input"
              type="text"
              className={`hex-text-input ${error ? 'has-error' : ''}`}
              value={hexInput}
              onChange={handleTextChange}
              placeholder="#7C3AED"
              maxLength={7}
              spellCheck={false}
              autoComplete="off"
            />
          </div>
          {error ? <span className="hex-error-msg">{error}</span> : null}
        </div>

        <button type="submit" className="picker-action-btn">
          Generate Shades
        </button>
      </form>

      <div
        className="picker-mini-strip"
        role="group"
        aria-label="Custom color shade preview"
      >
        {previewShades.map((shade) => (
          <button
            key={`${shade.name}-${shade.hex}`}
            type="button"
            className="picker-mini-cell"
            style={{ backgroundColor: shade.hex }}
            onClick={() => onCopyHex(shade.hex)}
            title={`${shade.name}: ${shade.hex} (Click to copy)`}
            aria-label={`Copy ${shade.name} ${shade.hex}`}
          />
        ))}
      </div>
    </section>
  );
}
