'use client';

import { useState, useEffect, useRef } from 'react';
import {
  generateColorlessSceneFromPrompt,
  PROMPT_SUGGESTIONS,
} from '@/utils/objectBlueprints';
import { PRESET_COLORS } from '@/utils/colorUtils';

const STUDIO_STORAGE_KEY = 'colorcraft_object_studio_v1';

const INITIAL_MESSAGE = {
  id: 'welcome-msg',
  role: 'assistant',
  text: 'Ask me to create any colorless object — like a car, bus, tree, house, rocket, cat, or even "car and tree". Then pick shades from our palette to paint each part!',
};

export default function ObjectChatStudio({
  selectedColor,
  shades,
  activeBrushHex,
  onSelectBrush,
  onSwitchPaletteColor,
  onNotify,
}) {
  const [promptInput, setPromptInput] = useState('');
  const [lastPrompt, setLastPrompt] = useState('car');
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [scene, setScene] = useState(() =>
    generateColorlessSceneFromPrompt('car')
  );
  const [partColors, setPartColors] = useState({});
  const [undoStack, setUndoStack] = useState([]);
  const [isEraser, setIsEraser] = useState(false);
  const [hoveredPart, setHoveredPart] = useState(null);

  const hasHydratedRef = useRef(false);
  const messagesBoxRef = useRef(null);
  const svgRef = useRef(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STUDIO_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.lastPrompt) {
          setLastPrompt(parsed.lastPrompt);
          setScene(generateColorlessSceneFromPrompt(parsed.lastPrompt));
        }
        if (parsed.partColors && typeof parsed.partColors === 'object') {
          setPartColors(parsed.partColors);
        }
        if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
          setMessages(parsed.messages);
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      hasHydratedRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (!hasHydratedRef.current) return;
    try {
      localStorage.setItem(
        STUDIO_STORAGE_KEY,
        JSON.stringify({
          lastPrompt,
          partColors,
          messages: messages.slice(-24),
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [lastPrompt, partColors, messages]);

  useEffect(() => {
    if (messagesBoxRef.current) {
      messagesBoxRef.current.scrollTop = messagesBoxRef.current.scrollHeight;
    }
  }, [messages]);

  const runPrompt = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const nextScene = generateColorlessSceneFromPrompt(trimmed);
    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const botMsg = {
      id: `bot-${Date.now() + 1}`,
      role: 'assistant',
      text: nextScene.reply,
    };

    setLastPrompt(trimmed);
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setScene(nextScene);
    setPartColors({});
    setUndoStack([]);
    setHoveredPart(null);
    setPromptInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runPrompt(promptInput);
  };

  const handlePaintPart = (partId) => {
    setUndoStack((prev) => [...prev.slice(-24), partColors]);

    if (isEraser) {
      setPartColors((prev) => {
        const copy = { ...prev };
        delete copy[partId];
        return copy;
      });
      return;
    }

    setPartColors((prev) => ({
      ...prev,
      [partId]: activeBrushHex,
    }));
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    setPartColors(previous);
  };

  const handleResetColorless = () => {
    if (Object.keys(partColors).length === 0) return;
    setUndoStack((prev) => [...prev.slice(-24), partColors]);
    setPartColors({});
    onNotify?.('Object reset to colorless!', null);
  };

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgRef.current);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = scene.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    link.href = url;
    link.download = `${safeName}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify?.(`Downloaded ${safeName}.svg!`, activeBrushHex);
  };

  const totalParts = scene.items.reduce(
    (sum, item) => sum + item.parts.length,
    0
  );
  const coloredCount = scene.items.reduce(
    (sum, item) =>
      sum + item.parts.filter((part) => Boolean(partColors[part.id])).length,
    0
  );

  const renderShape = (part) => {
    const fill = partColors[part.id] || '#FFFFFF';
    const isHovered = hoveredPart?.id === part.id;

    const commonProps = {
      key: part.id,
      fill,
      stroke: isHovered ? '#7C3AED' : '#1E293B',
      strokeWidth: isHovered ? 3.2 : 2.3,
      strokeLinejoin: 'round',
      strokeLinecap: 'round',
      className: 'studio-svg-part',
      onClick: () => handlePaintPart(part.id),
      onMouseEnter: () => setHoveredPart(part),
      onMouseLeave: () => setHoveredPart(null),
      role: 'button',
      tabIndex: 0,
      'aria-label': `Color ${part.label}`,
      onKeyDown: (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handlePaintPart(part.id);
        }
      },
    };

    switch (part.type) {
      case 'rect':
        return <rect {...part.attrs} {...commonProps} />;
      case 'circle':
        return <circle {...part.attrs} {...commonProps} />;
      case 'ellipse':
        return <ellipse {...part.attrs} {...commonProps} />;
      case 'polygon':
        return <polygon {...part.attrs} {...commonProps} />;
      default:
        return <path {...part.attrs} {...commonProps} />;
    }
  };

  return (
    <section
      id="studio-section"
      className="panel-card studio-panel"
      aria-labelledby="studio-heading"
    >
      <div className="section-header-row">
        <div>
          <h2 id="studio-heading" className="section-title">
            Object Prompt Chat &amp; Coloring Studio
          </h2>
          <p className="section-desc">
            Prompt any object (car, bus, tree, house, rocket...) to generate it
            colorless, then pick shades from our palette to paint it.
          </p>
        </div>

        <div className="studio-progress-pill">
          {coloredCount} / {totalParts} parts colored
        </div>
      </div>

      <div className="studio-grid">
        {/* Left: Chat Prompt Box */}
        <div className="chat-box-card">
          <div className="chat-box-header">
            <span className="chat-dot" aria-hidden="true" />
            <span className="chat-box-title">Object Prompt Assistant</span>
            <span className="chat-badge">Colorless Mode</span>
          </div>

          <div ref={messagesBoxRef} className="chat-messages" aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-bubble ${
                  msg.role === 'user' ? 'is-user' : 'is-assistant'
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chat-suggestions" aria-label="Quick object prompts">
            {PROMPT_SUGGESTIONS.map((label) => (
              <button
                key={label}
                type="button"
                className="chat-chip"
                onClick={() => runPrompt(label)}
              >
                {label}
              </button>
            ))}
          </div>

          <form className="chat-input-form" onSubmit={handleSubmit}>
            <input
              id="object-chat-input"
              type="text"
              className="chat-text-input"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="Ask for a car, bus, tree, house..."
              aria-label="Prompt to create a colorless object"
            />
            <button type="submit" className="chat-send-btn">
              Create
            </button>
          </form>
        </div>

        {/* Right: Palette Brush Bar & Colorless SVG Canvas */}
        <div className="canvas-box-card">
          <div className="brush-toolbar">
            <div className="active-brush-indicator">
              <span
                className="active-brush-swatch"
                style={{
                  backgroundColor: isEraser ? '#FFFFFF' : activeBrushHex,
                }}
              />
              <div className="active-brush-meta">
                <span className="active-brush-label">
                  {isEraser ? 'Eraser Mode' : 'Active Brush'}
                </span>
                <span className="active-brush-hex">
                  {isEraser ? 'Click part to clear' : activeBrushHex}
                </span>
              </div>
            </div>

            <div className="brush-swatches-group">
              <div
                className="brush-shade-row"
                role="group"
                aria-label="Pick shade from current palette"
              >
                {shades.map((shade) => {
                  const isActive =
                    !isEraser &&
                    activeBrushHex.toUpperCase() === shade.hex.toUpperCase();
                  return (
                    <button
                      key={`brush-${shade.name}-${shade.hex}`}
                      type="button"
                      className={`brush-shade-dot ${isActive ? 'is-active' : ''}`}
                      style={{ backgroundColor: shade.hex }}
                      onClick={() => {
                        setIsEraser(false);
                        onSelectBrush(shade.hex);
                      }}
                      title={`Paint with ${shade.name} (${shade.hex})`}
                      aria-label={`Select brush ${shade.name} ${shade.hex}`}
                    />
                  );
                })}
              </div>

              <div
                className="brush-preset-row"
                role="group"
                aria-label="Switch palette family"
              >
                {PRESET_COLORS.map((preset) => (
                  <button
                    key={`mini-preset-${preset.id}`}
                    type="button"
                    className={`brush-family-dot ${
                      selectedColor?.hex.toUpperCase() === preset.hex.toUpperCase()
                        ? 'is-selected'
                        : ''
                    }`}
                    style={{ backgroundColor: preset.hex }}
                    onClick={() => {
                      setIsEraser(false);
                      onSwitchPaletteColor(preset);
                    }}
                    title={`Switch palette to ${preset.name}`}
                    aria-label={`Switch palette to ${preset.name}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="canvas-stage">
            <div className="canvas-stage-header">
              <span className="canvas-scene-title">{scene.title}</span>
              <span className="canvas-hover-hint">
                {hoveredPart
                  ? `Click to ${isEraser ? 'clear' : 'paint'}: ${hoveredPart.label}`
                  : 'Click any colorless shape to fill with your brush'}
              </span>
            </div>

            <svg
              ref={svgRef}
              viewBox={scene.viewBox}
              className="studio-svg"
              role="img"
              aria-label={scene.title}
            >
              {scene.items.map((item, idx) => (
                <g
                  key={`${item.key}-${idx}`}
                  transform={`translate(${item.offsetX}, ${item.offsetY})`}
                >
                  {item.parts.map((part) => renderShape(part))}
                </g>
              ))}
            </svg>
          </div>

          <div className="canvas-actions-bar">
            <div className="canvas-actions-left">
              <button
                type="button"
                className={`btn-outline-sm ${isEraser ? 'is-eraser-active' : ''}`}
                onClick={() => setIsEraser((prev) => !prev)}
              >
                {isEraser ? 'Eraser: ON' : 'Eraser'}
              </button>
              <button
                type="button"
                className="btn-outline-sm"
                onClick={handleUndo}
                disabled={undoStack.length === 0}
              >
                Undo
              </button>
              <button
                type="button"
                className="btn-outline-sm"
                onClick={handleResetColorless}
                disabled={coloredCount === 0}
              >
                Reset Colorless
              </button>
            </div>

            <button
              type="button"
              className="btn-outline-sm"
              onClick={handleDownloadSvg}
            >
              Download SVG
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
