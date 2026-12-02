/**
 * Procedural colorless vector blueprints for the ColorCraft Object Chat Studio.
 * Each object exposes discrete SVG shapes (`parts`) with stable IDs so users can
 * paint each region individually using colors from the active ColorCraft palette.
 */

const OBJECT_CATALOG = [
  {
    key: 'car',
    name: 'Car',
    keywords: ['car', 'sedan', 'auto', 'vehicle', 'taxi', 'coupe', 'jeep'],
    width: 320,
    height: 190,
    parts: [
      {
        id: 'car-ground',
        label: 'Road Strip',
        type: 'rect',
        attrs: { x: 18, y: 152, width: 284, height: 12, rx: 6 },
      },
      {
        id: 'car-body',
        label: 'Car Body',
        type: 'path',
        attrs: {
          d: 'M36 128 L36 98 Q36 86 50 84 L84 80 L118 46 Q128 38 144 38 L208 38 Q224 38 236 52 L258 80 L282 86 Q292 89 292 102 L292 128 Q292 136 282 136 L46 136 Q36 136 36 128 Z',
        },
      },
      {
        id: 'car-roof',
        label: 'Roof Trim',
        type: 'path',
        attrs: {
          d: 'M116 46 Q126 36 144 36 L208 36 Q222 36 234 48 L224 52 L124 52 Z',
        },
      },
      {
        id: 'car-window-front',
        label: 'Front Window',
        type: 'path',
        attrs: {
          d: 'M180 50 L214 50 Q222 50 229 58 L244 78 L180 78 Z',
        },
      },
      {
        id: 'car-window-rear',
        label: 'Rear Window',
        type: 'path',
        attrs: {
          d: 'M126 50 L170 50 L170 78 L98 78 L119 56 Q122 50 126 50 Z',
        },
      },
      {
        id: 'car-stripe',
        label: 'Side Stripe',
        type: 'rect',
        attrs: { x: 46, y: 98, width: 236, height: 12, rx: 6 },
      },
      {
        id: 'car-headlight',
        label: 'Headlight',
        type: 'rect',
        attrs: { x: 274, y: 90, width: 18, height: 14, rx: 5 },
      },
      {
        id: 'car-taillight',
        label: 'Taillight',
        type: 'rect',
        attrs: { x: 34, y: 90, width: 14, height: 14, rx: 4 },
      },
      {
        id: 'car-wheel-rear',
        label: 'Rear Tire',
        type: 'circle',
        attrs: { cx: 94, cy: 136, r: 24 },
      },
      {
        id: 'car-rim-rear',
        label: 'Rear Rim',
        type: 'circle',
        attrs: { cx: 94, cy: 136, r: 11 },
      },
      {
        id: 'car-wheel-front',
        label: 'Front Tire',
        type: 'circle',
        attrs: { cx: 232, cy: 136, r: 24 },
      },
      {
        id: 'car-rim-front',
        label: 'Front Rim',
        type: 'circle',
        attrs: { cx: 232, cy: 136, r: 11 },
      },
    ],
  },
  {
    key: 'bus',
    name: 'Bus',
    keywords: ['bus', 'school bus', 'coach', 'minibus', 'shuttle', 'van'],
    width: 340,
    height: 195,
    parts: [
      {
        id: 'bus-road',
        label: 'Road Strip',
        type: 'rect',
        attrs: { x: 14, y: 156, width: 312, height: 12, rx: 6 },
      },
      {
        id: 'bus-body',
        label: 'Bus Body',
        type: 'rect',
        attrs: { x: 30, y: 34, width: 280, height: 108, rx: 18 },
      },
      {
        id: 'bus-roof',
        label: 'Roof Cap',
        type: 'path',
        attrs: {
          d: 'M48 34 L292 34 Q306 34 308 44 L32 44 Q34 34 48 34 Z',
        },
      },
      {
        id: 'bus-win-1',
        label: 'Passenger Window 1',
        type: 'rect',
        attrs: { x: 46, y: 54, width: 42, height: 34, rx: 6 },
      },
      {
        id: 'bus-win-2',
        label: 'Passenger Window 2',
        type: 'rect',
        attrs: { x: 96, y: 54, width: 42, height: 34, rx: 6 },
      },
      {
        id: 'bus-win-3',
        label: 'Passenger Window 3',
        type: 'rect',
        attrs: { x: 146, y: 54, width: 42, height: 34, rx: 6 },
      },
      {
        id: 'bus-door',
        label: 'Bus Door',
        type: 'rect',
        attrs: { x: 198, y: 54, width: 34, height: 84, rx: 5 },
      },
      {
        id: 'bus-windshield',
        label: 'Front Windshield',
        type: 'path',
        attrs: {
          d: 'M242 54 L294 54 Q304 54 306 64 L306 90 L242 90 Z',
        },
      },
      {
        id: 'bus-stripe',
        label: 'Side Stripe',
        type: 'rect',
        attrs: { x: 30, y: 102, width: 162, height: 14, rx: 3 },
      },
      {
        id: 'bus-headlight',
        label: 'Headlight',
        type: 'rect',
        attrs: { x: 294, y: 104, width: 16, height: 14, rx: 4 },
      },
      {
        id: 'bus-bumper',
        label: 'Front Bumper',
        type: 'rect',
        attrs: { x: 282, y: 126, width: 34, height: 12, rx: 5 },
      },
      {
        id: 'bus-wheel-rear',
        label: 'Rear Tire',
        type: 'circle',
        attrs: { cx: 92, cy: 142, r: 23 },
      },
      {
        id: 'bus-rim-rear',
        label: 'Rear Rim',
        type: 'circle',
        attrs: { cx: 92, cy: 142, r: 10 },
      },
      {
        id: 'bus-wheel-front',
        label: 'Front Tire',
        type: 'circle',
        attrs: { cx: 256, cy: 142, r: 23 },
      },
      {
        id: 'bus-rim-front',
        label: 'Front Rim',
        type: 'circle',
        attrs: { cx: 256, cy: 142, r: 10 },
      },
    ],
  },
  {
    key: 'tree',
    name: 'Tree',
    keywords: ['tree', 'trees', 'forest', 'oak', 'pine', 'wood'],
    width: 240,
    height: 210,
    parts: [
      {
        id: 'tree-mound',
        label: 'Grass Mound',
        type: 'path',
        attrs: {
          d: 'M26 186 Q120 158 214 186 L214 196 L26 196 Z',
        },
      },
      {
        id: 'tree-trunk',
        label: 'Tree Trunk',
        type: 'path',
        attrs: {
          d: 'M102 182 L106 112 L134 112 L138 182 Q120 186 102 182 Z',
        },
      },
      {
        id: 'tree-canopy-left',
        label: 'Left Foliage',
        type: 'circle',
        attrs: { cx: 78, cy: 96, r: 36 },
      },
      {
        id: 'tree-canopy-right',
        label: 'Right Foliage',
        type: 'circle',
        attrs: { cx: 162, cy: 96, r: 36 },
      },
      {
        id: 'tree-canopy-top',
        label: 'Top Foliage',
        type: 'circle',
        attrs: { cx: 120, cy: 62, r: 42 },
      },
      {
        id: 'tree-canopy-center',
        label: 'Center Foliage',
        type: 'circle',
        attrs: { cx: 120, cy: 98, r: 34 },
      },
      {
        id: 'tree-fruit-1',
        label: 'Blossom 1',
        type: 'circle',
        attrs: { cx: 88, cy: 84, r: 8 },
      },
      {
        id: 'tree-fruit-2',
        label: 'Blossom 2',
        type: 'circle',
        attrs: { cx: 144, cy: 66, r: 8 },
      },
      {
        id: 'tree-fruit-3',
        label: 'Blossom 3',
        type: 'circle',
        attrs: { cx: 156, cy: 106, r: 8 },
      },
    ],
  },
  {
    key: 'house',
    name: 'House',
    keywords: ['house', 'home', 'cottage', 'building', 'cabin', 'villa'],
    width: 280,
    height: 205,
    parts: [
      {
        id: 'house-lawn',
        label: 'Lawn Base',
        type: 'rect',
        attrs: { x: 20, y: 176, width: 240, height: 14, rx: 7 },
      },
      {
        id: 'house-chimney',
        label: 'Chimney',
        type: 'rect',
        attrs: { x: 186, y: 34, width: 26, height: 42, rx: 3 },
      },
      {
        id: 'house-wall',
        label: 'House Wall',
        type: 'rect',
        attrs: { x: 56, y: 92, width: 168, height: 84, rx: 4 },
      },
      {
        id: 'house-roof',
        label: 'Roof',
        type: 'polygon',
        attrs: { points: '140,26 36,96 244,96' },
      },
      {
        id: 'house-door',
        label: 'Front Door',
        type: 'rect',
        attrs: { x: 122, y: 120, width: 36, height: 56, rx: 4 },
      },
      {
        id: 'house-knob',
        label: 'Doorknob',
        type: 'circle',
        attrs: { cx: 150, cy: 149, r: 3.5 },
      },
      {
        id: 'house-win-left',
        label: 'Left Window',
        type: 'rect',
        attrs: { x: 74, y: 114, width: 32, height: 32, rx: 4 },
      },
      {
        id: 'house-win-right',
        label: 'Right Window',
        type: 'rect',
        attrs: { x: 174, y: 114, width: 32, height: 32, rx: 4 },
      },
      {
        id: 'house-attic-win',
        label: 'Attic Window',
        type: 'circle',
        attrs: { cx: 140, cy: 68, r: 13 },
      },
    ],
  },
  {
    key: 'rocket',
    name: 'Rocket',
    keywords: ['rocket', 'spaceship', 'spacecraft', 'shuttle', 'ufo'],
    width: 240,
    height: 220,
    parts: [
      {
        id: 'rocket-fin-left',
        label: 'Left Fin',
        type: 'path',
        attrs: { d: 'M88 124 L54 158 L54 176 L92 160 Z' },
      },
      {
        id: 'rocket-fin-right',
        label: 'Right Fin',
        type: 'path',
        attrs: { d: 'M152 124 L186 158 L186 176 L148 160 Z' },
      },
      {
        id: 'rocket-body',
        label: 'Rocket Body',
        type: 'path',
        attrs: {
          d: 'M120 20 Q156 54 156 124 L146 164 L94 164 L84 124 Q84 54 120 20 Z',
        },
      },
      {
        id: 'rocket-nose',
        label: 'Nose Cone',
        type: 'path',
        attrs: {
          d: 'M120 20 Q141 40 148 64 L92 64 Q99 40 120 20 Z',
        },
      },
      {
        id: 'rocket-porthole-frame',
        label: 'Window Frame',
        type: 'circle',
        attrs: { cx: 120, cy: 102, r: 21 },
      },
      {
        id: 'rocket-porthole-glass',
        label: 'Window Glass',
        type: 'circle',
        attrs: { cx: 120, cy: 102, r: 13 },
      },
      {
        id: 'rocket-thruster',
        label: 'Thruster Nozzle',
        type: 'rect',
        attrs: { x: 100, y: 164, width: 40, height: 12, rx: 3 },
      },
      {
        id: 'rocket-flame-outer',
        label: 'Outer Flame',
        type: 'path',
        attrs: { d: 'M102 176 L138 176 L120 210 Z' },
      },
      {
        id: 'rocket-star-1',
        label: 'Star Left',
        type: 'circle',
        attrs: { cx: 42, cy: 54, r: 7 },
      },
      {
        id: 'rocket-star-2',
        label: 'Star Right',
        type: 'circle',
        attrs: { cx: 196, cy: 66, r: 6 },
      },
    ],
  },
  {
    key: 'flower',
    name: 'Flower',
    keywords: ['flower', 'rose', 'sunflower', 'daisy', 'plant', 'tulip'],
    width: 240,
    height: 215,
    parts: [
      {
        id: 'flower-pot',
        label: 'Flower Pot',
        type: 'path',
        attrs: { d: 'M84 146 L156 146 L146 198 L94 198 Z' },
      },
      {
        id: 'flower-pot-rim',
        label: 'Pot Rim',
        type: 'rect',
        attrs: { x: 78, y: 134, width: 84, height: 14, rx: 5 },
      },
      {
        id: 'flower-stem',
        label: 'Stem',
        type: 'rect',
        attrs: { x: 115, y: 78, width: 10, height: 56, rx: 4 },
      },
      {
        id: 'flower-leaf-left',
        label: 'Left Leaf',
        type: 'path',
        attrs: { d: 'M115 112 Q80 96 76 118 Q94 132 115 118 Z' },
      },
      {
        id: 'flower-leaf-right',
        label: 'Right Leaf',
        type: 'path',
        attrs: { d: 'M125 106 Q160 90 164 112 Q146 126 125 112 Z' },
      },
      {
        id: 'flower-petal-1',
        label: 'Top Petal',
        type: 'circle',
        attrs: { cx: 120, cy: 36, r: 18 },
      },
      {
        id: 'flower-petal-2',
        label: 'Top-Right Petal',
        type: 'circle',
        attrs: { cx: 146, cy: 52, r: 18 },
      },
      {
        id: 'flower-petal-3',
        label: 'Bottom-Right Petal',
        type: 'circle',
        attrs: { cx: 138, cy: 80, r: 18 },
      },
      {
        id: 'flower-petal-4',
        label: 'Bottom-Left Petal',
        type: 'circle',
        attrs: { cx: 102, cy: 80, r: 18 },
      },
      {
        id: 'flower-petal-5',
        label: 'Top-Left Petal',
        type: 'circle',
        attrs: { cx: 94, cy: 52, r: 18 },
      },
      {
        id: 'flower-center',
        label: 'Flower Center',
        type: 'circle',
        attrs: { cx: 120, cy: 62, r: 17 },
      },
    ],
  },
  {
    key: 'robot',
    name: 'Robot',
    keywords: ['robot', 'bot', 'android', 'mech', 'cyborg'],
    width: 240,
    height: 215,
    parts: [
      {
        id: 'robot-antenna',
        label: 'Antenna Bulb',
        type: 'circle',
        attrs: { cx: 120, cy: 24, r: 8 },
      },
      {
        id: 'robot-head',
        label: 'Robot Head',
        type: 'rect',
        attrs: { x: 80, y: 38, width: 80, height: 52, rx: 14 },
      },
      {
        id: 'robot-visor',
        label: 'Eye Visor',
        type: 'rect',
        attrs: { x: 92, y: 50, width: 56, height: 20, rx: 8 },
      },
      {
        id: 'robot-torso',
        label: 'Robot Torso',
        type: 'rect',
        attrs: { x: 72, y: 96, width: 96, height: 68, rx: 14 },
      },
      {
        id: 'robot-chest',
        label: 'Chest Panel',
        type: 'rect',
        attrs: { x: 90, y: 112, width: 60, height: 34, rx: 8 },
      },
      {
        id: 'robot-arm-left',
        label: 'Left Arm',
        type: 'rect',
        attrs: { x: 42, y: 100, width: 24, height: 52, rx: 10 },
      },
      {
        id: 'robot-arm-right',
        label: 'Right Arm',
        type: 'rect',
        attrs: { x: 174, y: 100, width: 24, height: 52, rx: 10 },
      },
      {
        id: 'robot-leg-left',
        label: 'Left Leg',
        type: 'rect',
        attrs: { x: 86, y: 164, width: 24, height: 36, rx: 8 },
      },
      {
        id: 'robot-leg-right',
        label: 'Right Leg',
        type: 'rect',
        attrs: { x: 130, y: 164, width: 24, height: 36, rx: 8 },
      },
    ],
  },
  {
    key: 'butterfly',
    name: 'Butterfly',
    keywords: ['butterfly', 'moth', 'insect'],
    width: 260,
    height: 200,
    parts: [
      {
        id: 'bfly-wing-ul',
        label: 'Upper Left Wing',
        type: 'path',
        attrs: { d: 'M122 92 Q54 20 34 68 Q28 106 120 108 Z' },
      },
      {
        id: 'bfly-wing-ur',
        label: 'Upper Right Wing',
        type: 'path',
        attrs: { d: 'M138 92 Q206 20 226 68 Q232 106 140 108 Z' },
      },
      {
        id: 'bfly-wing-ll',
        label: 'Lower Left Wing',
        type: 'path',
        attrs: { d: 'M122 112 Q46 116 56 158 Q74 182 122 134 Z' },
      },
      {
        id: 'bfly-wing-lr',
        label: 'Lower Right Wing',
        type: 'path',
        attrs: { d: 'M138 112 Q214 116 204 158 Q186 182 138 134 Z' },
      },
      {
        id: 'bfly-spot-l',
        label: 'Left Wing Spot',
        type: 'circle',
        attrs: { cx: 74, cy: 74, r: 14 },
      },
      {
        id: 'bfly-spot-r',
        label: 'Right Wing Spot',
        type: 'circle',
        attrs: { cx: 186, cy: 74, r: 14 },
      },
      {
        id: 'bfly-body',
        label: 'Body',
        type: 'rect',
        attrs: { x: 121, y: 74, width: 18, height: 74, rx: 9 },
      },
      {
        id: 'bfly-head',
        label: 'Head',
        type: 'circle',
        attrs: { cx: 130, cy: 62, r: 12 },
      },
    ],
  },
  {
    key: 'boat',
    name: 'Sailboat',
    keywords: ['boat', 'ship', 'sailboat', 'yacht', 'vessel'],
    width: 280,
    height: 205,
    parts: [
      {
        id: 'boat-sun',
        label: 'Sun',
        type: 'circle',
        attrs: { cx: 222, cy: 48, r: 22 },
      },
      {
        id: 'boat-sail-main',
        label: 'Main Sail',
        type: 'polygon',
        attrs: { points: '132,32 132,126 208,126' },
      },
      {
        id: 'boat-sail-jib',
        label: 'Front Sail',
        type: 'polygon',
        attrs: { points: '122,46 122,126 70,126' },
      },
      {
        id: 'boat-hull',
        label: 'Boat Hull',
        type: 'path',
        attrs: { d: 'M46 134 L234 134 L210 168 L70 168 Z' },
      },
      {
        id: 'boat-stripe',
        label: 'Hull Stripe',
        type: 'rect',
        attrs: { x: 60, y: 144, width: 160, height: 10, rx: 4 },
      },
      {
        id: 'boat-water',
        label: 'Ocean Wave',
        type: 'path',
        attrs: {
          d: 'M20 174 Q58 164 96 174 T172 174 T260 174 L260 192 L20 192 Z',
        },
      },
    ],
  },
  {
    key: 'cat',
    name: 'Cat',
    keywords: ['cat', 'kitten', 'kitty', 'pet'],
    width: 240,
    height: 205,
    parts: [
      {
        id: 'cat-tail',
        label: 'Tail',
        type: 'path',
        attrs: { d: 'M162 162 Q204 150 198 112 Q196 98 184 102 Q186 138 156 148 Z' },
      },
      {
        id: 'cat-body',
        label: 'Body',
        type: 'path',
        attrs: { d: 'M82 114 Q120 104 158 114 L166 184 L74 184 Z' },
      },
      {
        id: 'cat-belly',
        label: 'Belly Patch',
        type: 'ellipse',
        attrs: { cx: 120, cy: 152, rx: 24, ry: 26 },
      },
      {
        id: 'cat-ear-left',
        label: 'Left Ear',
        type: 'polygon',
        attrs: { points: '76,66 84,26 108,52' },
      },
      {
        id: 'cat-ear-right',
        label: 'Right Ear',
        type: 'polygon',
        attrs: { points: '164,66 156,26 132,52' },
      },
      {
        id: 'cat-head',
        label: 'Head',
        type: 'circle',
        attrs: { cx: 120, cy: 78, r: 38 },
      },
      {
        id: 'cat-nose',
        label: 'Nose',
        type: 'polygon',
        attrs: { points: '114,82 126,82 120,90' },
      },
      {
        id: 'cat-collar',
        label: 'Collar',
        type: 'rect',
        attrs: { x: 92, y: 110, width: 56, height: 10, rx: 5 },
      },
    ],
  },
  {
    key: 'cake',
    name: 'Cake',
    keywords: ['cake', 'birthday', 'cupcake', 'dessert'],
    width: 240,
    height: 205,
    parts: [
      {
        id: 'cake-plate',
        label: 'Cake Plate',
        type: 'rect',
        attrs: { x: 34, y: 170, width: 172, height: 14, rx: 7 },
      },
      {
        id: 'cake-tier-bottom',
        label: 'Bottom Tier',
        type: 'rect',
        attrs: { x: 54, y: 122, width: 132, height: 48, rx: 8 },
      },
      {
        id: 'cake-tier-top',
        label: 'Top Tier',
        type: 'rect',
        attrs: { x: 74, y: 78, width: 92, height: 44, rx: 8 },
      },
      {
        id: 'cake-icing',
        label: 'Frosting Drip',
        type: 'path',
        attrs: {
          d: 'M74 78 L166 78 L166 96 Q152 104 142 94 Q130 106 120 94 Q108 106 96 94 Q86 104 74 96 Z',
        },
      },
      {
        id: 'cake-candle',
        label: 'Candle',
        type: 'rect',
        attrs: { x: 114, y: 46, width: 12, height: 32, rx: 4 },
      },
      {
        id: 'cake-flame',
        label: 'Candle Flame',
        type: 'path',
        attrs: { d: 'M120 22 Q130 34 120 44 Q110 34 120 22 Z' },
      },
    ],
  },
];

function createFallbackBlueprint(promptLabel) {
  const cleanLabel = promptLabel.trim() || 'Geometric Art';
  return {
    key: 'geometric',
    name: cleanLabel,
    width: 260,
    height: 205,
    parts: [
      {
        id: 'geo-frame',
        label: 'Outer Frame',
        type: 'rect',
        attrs: { x: 32, y: 20, width: 196, height: 165, rx: 18 },
      },
      {
        id: 'geo-circle-outer',
        label: 'Outer Ring',
        type: 'circle',
        attrs: { cx: 130, cy: 102, r: 64 },
      },
      {
        id: 'geo-diamond',
        label: 'Center Diamond',
        type: 'polygon',
        attrs: { points: '130,44 188,102 130,160 72,102' },
      },
      {
        id: 'geo-petal-top',
        label: 'Top Accent',
        type: 'circle',
        attrs: { cx: 130, cy: 56, r: 16 },
      },
      {
        id: 'geo-petal-bottom',
        label: 'Bottom Accent',
        type: 'circle',
        attrs: { cx: 130, cy: 148, r: 16 },
      },
      {
        id: 'geo-petal-left',
        label: 'Left Accent',
        type: 'circle',
        attrs: { cx: 84, cy: 102, r: 16 },
      },
      {
        id: 'geo-petal-right',
        label: 'Right Accent',
        type: 'circle',
        attrs: { cx: 176, cy: 102, r: 16 },
      },
      {
        id: 'geo-core',
        label: 'Center Core',
        type: 'circle',
        attrs: { cx: 130, cy: 102, r: 22 },
      },
    ],
  };
}

/**
 * Matches user prompt text against one or more object blueprints and returns
 * a composed colorless scene ready for interactive SVG painting.
 */
export function generateColorlessSceneFromPrompt(promptText) {
  const normalized = (promptText || '').toLowerCase().trim();

  if (!normalized) {
    return buildScene([OBJECT_CATALOG[0]], 'Car');
  }

  // Find all matching objects ordered by appearance in the user's prompt
  const matches = [];
  for (const item of OBJECT_CATALOG) {
    let bestPos = Infinity;
    for (const kw of item.keywords) {
      const regex = new RegExp(`\\b${kw}\\b`, 'i');
      const m = regex.exec(normalized);
      if (m && m.index < bestPos) {
        bestPos = m.index;
      }
    }
    if (bestPos !== Infinity) {
      matches.push({ item, pos: bestPos });
    }
  }

  matches.sort((a, b) => a.pos - b.pos);
  const selectedObjects = matches.slice(0, 3).map((m) => m.item);

  if (selectedObjects.length === 0) {
    const cleanTitle =
      promptText.trim().slice(0, 28) || 'Geometric Pattern';
    const fallback = createFallbackBlueprint(cleanTitle);
    return {
      title: `${fallback.name} (Colorless Canvas)`,
      reply: `I created a colorless geometric coloring canvas inspired by "${cleanTitle}". Pick any shade from your palette and click each shape to color it!`,
      viewBox: `0 0 ${fallback.width} ${fallback.height}`,
      items: [{ ...fallback, offsetX: 0, offsetY: 0 }],
    };
  }

  const namesList = selectedObjects.map((o) => o.name);
  const titleText =
    namesList.length === 1
      ? `Colorless ${namesList[0]}`
      : `Colorless ${namesList.join(' & ')}`;

  return buildScene(selectedObjects, titleText);
}

function buildScene(objects, titleText) {
  const gap = 16;
  const maxHeight = Math.max(...objects.map((o) => o.height));
  let cursorX = 0;

  const items = objects.map((obj, idx) => {
    const offsetX = cursorX;
    const offsetY = maxHeight - obj.height;
    cursorX += obj.width + gap;

    // Prefix part IDs with index when multiple objects exist so each copy is independent
    const scopedParts = obj.parts.map((part) => ({
      ...part,
      id: objects.length > 1 ? `${idx}-${part.id}` : part.id,
      label: objects.length > 1 ? `${obj.name} ${part.label}` : part.label,
    }));

    return {
      ...obj,
      parts: scopedParts,
      offsetX,
      offsetY,
    };
  });

  const totalWidth = Math.max(240, cursorX - gap);
  const partTotal = items.reduce((acc, item) => acc + item.parts.length, 0);

  return {
    title: titleText,
    reply: `Created a colorless ${titleText.replace(/^Colorless\s+/i, '')} with ${partTotal} paintable sections! Pick a shade from our ColorCraft palette and click any part to fill it.`,
    viewBox: `0 0 ${totalWidth} ${maxHeight}`,
    items,
  };
}

export const PROMPT_SUGGESTIONS = [
  'Car',
  'Bus',
  'Tree',
  'House',
  'Rocket',
  'Car and Tree',
  'Butterfly',
  'Cat',
];
