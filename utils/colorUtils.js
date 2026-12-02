/**
 * ColorCraft color conversion, contrast calculation, and shade generation utilities.
 */

export const PRESET_COLORS = [
  { id: 'purple', name: 'Purple', hex: '#7C3AED' },
  { id: 'blue', name: 'Blue', hex: '#3B82F6' },
  { id: 'green', name: 'Green', hex: '#10B981' },
  { id: 'red', name: 'Red', hex: '#EF4444' },
  { id: 'orange', name: 'Orange', hex: '#F97316' },
  { id: 'yellow', name: 'Yellow', hex: '#EAB308' },
  { id: 'pink', name: 'Pink', hex: '#EC4899' },
];

export const TRENDING_COLORS = [
  { name: 'Electric Indigo', hex: '#6366F1', tag: 'UI Primary' },
  { name: 'Oceanic Teal', hex: '#0D9488', tag: 'Modern SaaS' },
  { name: 'Coral Sunset', hex: '#FB7185', tag: 'Vibrant' },
  { name: 'Cyber Mint', hex: '#34D399', tag: 'Fresh' },
  { name: 'Amber Glow', hex: '#F59E0B', tag: 'Warm Accent' },
  { name: 'Royal Plum', hex: '#9333EA', tag: 'Editorial' },
];

export const MOOD_BOARDS = [
  { id: 'calm', label: 'Calm', icon: 'leaf', hex: '#3B82F6', name: 'Calm Azure' },
  { id: 'luxury', label: 'Luxury', icon: 'gem', hex: '#7C3AED', name: 'Royal Violet' },
  { id: 'nature', label: 'Nature', icon: 'sprout', hex: '#10B981', name: 'Forest Emerald' },
  { id: 'romantic', label: 'Romantic', icon: 'heart', hex: '#EC4899', name: 'Rose Bloom' },
  { id: 'energetic', label: 'Energetic', icon: 'bolt', hex: '#F97316', name: 'Solar Blaze' },
];

const SHADE_STEPS = [
  { name: 'Darkest', type: 'dark', factor: 0.39 },
  { name: 'Dark', type: 'dark', factor: 0.6 },
  { name: 'Medium Dark', type: 'dark', factor: 0.83 },
  { name: 'Base / Original', type: 'base', factor: 1 },
  { name: 'Medium Light', type: 'light', factor: 0.38 },
  { name: 'Light', type: 'light', factor: 0.58 },
  { name: 'Very Light', type: 'light', factor: 0.78 },
  { name: 'Lightest', type: 'light', factor: 0.91 },
];

/**
 * Normalizes a HEX string to uppercase #RRGGBB format, or returns null if invalid.
 * Supports 3-digit (#abc) and 6-digit (#aabbcc) strings with or without leading #.
 */
export function normalizeHex(input) {
  if (typeof input !== 'string') return null;
  const cleaned = input.trim().replace(/^#/, '');

  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const expanded = cleaned
      .split('')
      .map((ch) => ch + ch)
      .join('');
    return `#${expanded.toUpperCase()}`;
  }

  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }

  return null;
}

/**
 * Checks whether a string is a valid 3- or 6-digit HEX color.
 */
export function isValidHex(input) {
  return normalizeHex(input) !== null;
}

/**
 * Converts a valid HEX color to RGB channels (0-255).
 */
export function hexToRgb(hex) {
  const normalized = normalizeHex(hex);
  if (!normalized) {
    return { r: 124, g: 58, b: 237 };
  }

  const intVal = parseInt(normalized.slice(1), 16);
  return {
    r: (intVal >> 16) & 255,
    g: (intVal >> 8) & 255,
    b: intVal & 255,
  };
}

/**
 * Converts RGB channels (0-255) to an uppercase #RRGGBB HEX string.
 */
export function rgbToHex(r, g, b) {
  const toHex = (value) =>
    Math.max(0, Math.min(255, Math.round(value)))
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Converts RGB (0-255) to HSL (h: 0-360, s: 0-100, l: 0-100).
 */
export function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;

  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case rn:
        h = ((gn - bn) / delta) % 6;
        break;
      case gn:
        h = (bn - rn) / delta + 2;
        break;
      default:
        h = (rn - gn) / delta + 4;
        break;
    }
    h *= 60;
    if (h < 0) h += 360;
  }

  return {
    h: Math.round(h * 10) / 10,
    s: Math.round(s * 1000) / 10,
    l: Math.round(l * 1000) / 10,
  };
}

/**
 * Converts HSL (h: 0-360, s: 0-100, l: 0-100) to RGB (0-255).
 */
export function hslToRgb(h, s, l) {
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;
  const hue = ((h % 360) + 360) % 360;

  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = ln - c / 2;

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (hue < 60) {
    r1 = c;
    g1 = x;
  } else if (hue < 120) {
    r1 = x;
    g1 = c;
  } else if (hue < 180) {
    g1 = c;
    b1 = x;
  } else if (hue < 240) {
    g1 = x;
    b1 = c;
  } else if (hue < 300) {
    r1 = x;
    b1 = c;
  } else {
    r1 = c;
    b1 = x;
  }

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

/**
 * Computes WCAG 2.1 relative luminance for a HEX color.
 */
export function getRelativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const linearize = (channel) => {
    const srgb = channel / 255;
    return srgb <= 0.03928
      ? srgb / 12.92
      : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };

  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

/**
 * Returns optimal accessible text color ('#FFFFFF' or '#111827') for any background HEX.
 */
export function getContrastTextColor(hex) {
  const lum = getRelativeLuminance(hex);
  const contrastWithWhite = (1.0 + 0.05) / (lum + 0.05);
  const darkLum = 0.008; // #111827 relative luminance
  const contrastWithDark = (lum + 0.05) / (darkLum + 0.05);

  return contrastWithWhite >= contrastWithDark ? '#FFFFFF' : '#111827';
}

/**
 * Returns true if the color is perceptually light (dark text should be used on it).
 */
export function isLightColor(hex) {
  return getContrastTextColor(hex) === '#111827';
}

/**
 * Mixes two RGB colors linearly by weight (0 = rgb1, 1 = rgb2).
 */
function mixRgb(rgb1, rgb2, weight) {
  return {
    r: rgb1.r + (rgb2.r - rgb1.r) * weight,
    g: rgb1.g + (rgb2.g - rgb1.g) * weight,
    b: rgb1.b + (rgb2.b - rgb1.b) * weight,
  };
}

/**
 * Generates 8 mathematically derived shades from Darkest to Lightest for any base HEX.
 * The Base / Original shade is guaranteed to remain the exact input color.
 */
export function generateShades(baseHex) {
  const normalizedBase = normalizeHex(baseHex) || '#7C3AED';
  const baseRgb = hexToRgb(normalizedBase);
  const { h, s, l } = rgbToHsl(baseRgb.r, baseRgb.g, baseRgb.b);

  // Use RGB blending for near-black/near-white edge cases so all 8 steps stay distinct
  const isNearAchromaticExtreme = l < 6 || l > 95;

  return SHADE_STEPS.map((step, index) => {
    let shadeHex = normalizedBase;

    if (step.type === 'dark') {
      if (isNearAchromaticExtreme) {
        const mixed = mixRgb(baseRgb, { r: 0, g: 0, b: 0 }, 1 - step.factor);
        shadeHex = rgbToHex(mixed.r, mixed.g, mixed.b);
      } else {
        const targetL = Math.max(4, l * step.factor);
        // Slightly preserve richness in deep shades without oversaturating grays
        const targetS = s > 8 ? Math.min(96, s * (1 + (1 - step.factor) * 0.04)) : s;
        const darkRgb = hslToRgb(h, targetS, targetL);
        shadeHex = rgbToHex(darkRgb.r, darkRgb.g, darkRgb.b);
      }
    } else if (step.type === 'light') {
      if (isNearAchromaticExtreme) {
        const mixed = mixRgb(baseRgb, { r: 255, g: 255, b: 255 }, step.factor);
        shadeHex = rgbToHex(mixed.r, mixed.g, mixed.b);
      } else {
        const targetL = Math.min(98, l + (100 - l) * step.factor);
        // Gently soften saturation at the very lightest tint so it feels airy
        const targetS = s > 8 ? Math.max(18, s * (1 - step.factor * 0.08)) : s;
        const lightRgb = hslToRgb(h, targetS, targetL);
        shadeHex = rgbToHex(lightRgb.r, lightRgb.g, lightRgb.b);
      }
    }

    const textColor = getContrastTextColor(shadeHex);
    const lightBg = isLightColor(shadeHex);

    return {
      index,
      name: step.name,
      hex: shadeHex,
      isBase: step.type === 'base',
      textColor,
      isLight: lightBg,
    };
  });
}

/**
 * Generates a subtle header gradient from a base HEX for the expanded panel header.
 */
export function getHeaderStyleColors(baseHex) {
  const normalized = normalizeHex(baseHex) || '#7C3AED';
  const rgb = hexToRgb(normalized);
  const { h, s, l } = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const deeperL = Math.max(10, l * 0.84);
  const deeperRgb = hslToRgb(h, s, deeperL);
  const deeperHex = rgbToHex(deeperRgb.r, deeperRgb.g, deeperRgb.b);

  return {
    startHex: deeperHex,
    endHex: normalized,
    textColor: getContrastTextColor(normalized),
  };
}

/**
 * Returns full Color DNA breakdown (HEX, RGB, HSL, formatted strings) for a color.
 */
export function getColorDna(hex) {
  const normalized = normalizeHex(hex) || '#7C3AED';
  const rgb = hexToRgb(normalized);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const hueRounded = Math.round(hsl.h);
  const satRounded = Math.round(hsl.s);
  const lightRounded = Math.round(hsl.l);

  return {
    hex: normalized,
    rgb,
    hsl: { h: hueRounded, s: satRounded, l: lightRounded },
    rgbText: `${rgb.r}, ${rgb.g}, ${rgb.b}`,
    rgbCss: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
    hslText: `${hueRounded}°, ${satRounded}%, ${lightRounded}%`,
    hslCss: `hsl(${hueRounded}, ${satRounded}%, ${lightRounded}%)`,
  };
}

/**
 * Computes Complementary, Analogous, Triadic, and Tetradic harmony HEX arrays.
 */
export function getColorHarmonies(hex) {
  const normalized = normalizeHex(hex) || '#7C3AED';
  const rgb = hexToRgb(normalized);
  const { h, s, l } = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const safeS = Math.max(s, 35);
  const safeL = Math.min(Math.max(l, 32), 72);

  const shiftHex = (deg) => {
    if (deg === 0) return normalized;
    const shifted = hslToRgb((h + deg + 360) % 360, safeS, safeL);
    return rgbToHex(shifted.r, shifted.g, shifted.b);
  };

  return [
    {
      id: 'complementary',
      label: 'Complementary',
      colors: [normalized, shiftHex(180)],
    },
    {
      id: 'analogous',
      label: 'Analogous',
      colors: [shiftHex(-28), normalized, shiftHex(28)],
    },
    {
      id: 'triadic',
      label: 'Triadic',
      colors: [normalized, shiftHex(120), shiftHex(240)],
    },
    {
      id: 'tetradic',
      label: 'Tetradic',
      colors: [normalized, shiftHex(90), shiftHex(180), shiftHex(270)],
    },
  ];
}
