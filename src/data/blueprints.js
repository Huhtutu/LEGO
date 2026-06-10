export const LEGO_PALETTE = [
  '#f2f3f2', '#161616', '#a0a5a9', '#6c6e68', '#c4281b', '#e4cd9e',
  '#f5cd2f', '#f8b333', '#237841', '#4b9f4a', '#0d69ab', '#5a93db',
  '#05131d', '#81007b', '#aa7f2e', '#582a12', '#ff8014', '#c870a0',
];

export const SAMPLE_IMAGES = [
  {
    name: '小房子',
    paint(ctx, size) {
      ctx.fillStyle = '#9cc7e8';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = '#6baa5b';
      ctx.fillRect(0, size * 0.7, size, size * 0.3);
      ctx.fillStyle = '#c4281b';
      ctx.beginPath();
      ctx.moveTo(size * 0.18, size * 0.48);
      ctx.lineTo(size * 0.5, size * 0.22);
      ctx.lineTo(size * 0.82, size * 0.48);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f2f3f2';
      ctx.fillRect(size * 0.25, size * 0.48, size * 0.5, size * 0.28);
      ctx.fillStyle = '#582a12';
      ctx.fillRect(size * 0.47, size * 0.6, size * 0.12, size * 0.16);
      ctx.fillStyle = '#5a93db';
      ctx.fillRect(size * 0.31, size * 0.55, size * 0.1, size * 0.09);
      ctx.fillRect(size * 0.62, size * 0.55, size * 0.1, size * 0.09);
    },
  },
  {
    name: '小汽车',
    paint(ctx, size) {
      ctx.fillStyle = '#f5cd2f';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = '#0d69ab';
      ctx.fillRect(size * 0.17, size * 0.48, size * 0.66, size * 0.18);
      ctx.fillRect(size * 0.32, size * 0.36, size * 0.34, size * 0.16);
      ctx.fillStyle = '#f2f3f2';
      ctx.fillRect(size * 0.38, size * 0.39, size * 0.1, size * 0.1);
      ctx.fillRect(size * 0.52, size * 0.39, size * 0.1, size * 0.1);
      ctx.fillStyle = '#161616';
      ctx.beginPath();
      ctx.arc(size * 0.32, size * 0.67, size * 0.07, 0, Math.PI * 2);
      ctx.arc(size * 0.68, size * 0.67, size * 0.07, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  {
    name: '小飞机',
    paint(ctx, size) {
      ctx.fillStyle = '#5a93db';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = '#f2f3f2';
      ctx.beginPath();
      ctx.moveTo(size * 0.5, size * 0.18);
      ctx.lineTo(size * 0.58, size * 0.74);
      ctx.lineTo(size * 0.5, size * 0.84);
      ctx.lineTo(size * 0.42, size * 0.74);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#c4281b';
      ctx.beginPath();
      ctx.moveTo(size * 0.5, size * 0.45);
      ctx.lineTo(size * 0.18, size * 0.64);
      ctx.lineTo(size * 0.45, size * 0.64);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(size * 0.5, size * 0.45);
      ctx.lineTo(size * 0.82, size * 0.64);
      ctx.lineTo(size * 0.55, size * 0.64);
      ctx.closePath();
      ctx.fill();
    },
  },
];

export const BLUEPRINT_CATEGORIES = [
  { id: 'animal', name: '动物类' },
  { id: 'vehicle', name: '\u8f7d\u5177\u7c7b' },
  { id: 'mecha', name: '机甲类' },
  { id: 'plant', name: '植物类' },
];

export const COLOR_STYLES = [
  { id: 'classic', name: '经典乐高', map: {} },
  {
    id: 'cyber',
    name: '赛博霓虹',
    map: {
      '#237841': '#0d69ab',
      '#4b9f4a': '#5a93db',
      '#a0a5a9': '#6c6e68',
      '#6c6e68': '#05131d',
      '#c4281b': '#ff8014',
      '#f5cd2f': '#c870a0',
      '#aa7f2e': '#81007b',
      '#582a12': '#161616',
    },
  },
  {
    id: 'candy',
    name: '糖果配色',
    map: {
      '#237841': '#4b9f4a',
      '#4b9f4a': '#e4cd9e',
      '#a0a5a9': '#f2f3f2',
      '#6c6e68': '#5a93db',
      '#c4281b': '#c870a0',
      '#f5cd2f': '#f8b333',
      '#aa7f2e': '#e4cd9e',
      '#582a12': '#aa7f2e',
      '#161616': '#81007b',
    },
  },
  {
    id: 'mono',
    name: '打印灰模',
    map: {
      '#f2f3f2': '#f2f3f2',
      '#161616': '#6c6e68',
      '#a0a5a9': '#a0a5a9',
      '#6c6e68': '#6c6e68',
      '#c4281b': '#a0a5a9',
      '#e4cd9e': '#f2f3f2',
      '#f5cd2f': '#d8dbd6',
      '#f8b333': '#a0a5a9',
      '#237841': '#6c6e68',
      '#4b9f4a': '#a0a5a9',
      '#0d69ab': '#6c6e68',
      '#5a93db': '#a0a5a9',
      '#05131d': '#161616',
      '#81007b': '#6c6e68',
      '#aa7f2e': '#a0a5a9',
      '#582a12': '#6c6e68',
      '#ff8014': '#a0a5a9',
      '#c870a0': '#d8dbd6',
    },
  },
];

const brick = (id, step, x, y, z, w, d, color) => ({ id, step, x, y, z, w, d, color });

export const BRICK_BLUEPRINTS = [
  {
    id: 'cat',
    name: '圆脸小猫',
    category: 'animal',
    series: 'tiny-zoo',
    difficulty: '入门',
    size: '8 x 7 x 5',
    tagline: '圆脑袋、小尾巴，适合做第一只桌面宠物。',
    steps: ['底座和身体', '头部轮廓', '耳朵和尾巴', '五官'],
    bricks: [
      brick('cat-base-1', 1, 0, 0, 1, 2, 4, '#6c6e68'),
      brick('cat-base-2', 1, 2, 0, 1, 2, 4, '#6c6e68'),
      brick('cat-body-1', 1, 1, 1, 1, 2, 4, '#a0a5a9'),
      brick('cat-body-2', 1, 0, 2, 2, 4, 2, '#a0a5a9'),
      brick('cat-head-1', 2, 0, 3, 1, 4, 4, '#a0a5a9'),
      brick('cat-head-2', 2, 1, 4, 1, 2, 4, '#a0a5a9'),
      brick('cat-ear-1', 3, 0, 5, 1, 1, 1, '#a0a5a9'),
      brick('cat-ear-2', 3, 3, 5, 1, 1, 1, '#a0a5a9'),
      brick('cat-tail', 3, 4, 2, 3, 1, 3, '#6c6e68'),
      brick('cat-eye-1', 4, 1, 5, 0, 1, 1, '#161616'),
      brick('cat-eye-2', 4, 2, 5, 0, 1, 1, '#161616'),
      brick('cat-nose', 4, 1, 4, 0, 2, 1, '#c870a0'),
    ],
  },
  {
    id: 'dino',
    name: '小恐龙',
    category: 'animal',
    series: 'tiny-zoo',
    difficulty: '进阶',
    size: '10 x 5 x 5',
    tagline: '带背刺的小型恐龙，适合展示轮廓和层级。',
    steps: ['身体', '腿部', '脖子和头', '尾巴和背刺'],
    bricks: [
      brick('dino-body-1', 1, 1, 1, 1, 4, 2, '#237841'),
      brick('dino-body-2', 1, 5, 1, 1, 2, 2, '#237841'),
      brick('dino-back', 1, 2, 2, 1, 4, 2, '#4b9f4a'),
      brick('dino-leg-1', 2, 1, 0, 1, 1, 1, '#237841'),
      brick('dino-leg-2', 2, 5, 0, 1, 1, 1, '#237841'),
      brick('dino-leg-3', 2, 2, 0, 2, 1, 1, '#237841'),
      brick('dino-leg-4', 2, 6, 0, 2, 1, 1, '#237841'),
      brick('dino-neck', 3, 6, 2, 1, 1, 2, '#4b9f4a'),
      brick('dino-head', 3, 7, 3, 1, 2, 2, '#4b9f4a'),
      brick('dino-eye', 3, 8, 4, 0, 1, 1, '#161616'),
      brick('dino-tail-1', 4, 0, 1, 1, 1, 2, '#237841'),
      brick('dino-tail-2', 4, -1, 1, 1, 1, 1, '#237841'),
      brick('dino-spike-1', 4, 2, 3, 1, 1, 1, '#f5cd2f'),
      brick('dino-spike-2', 4, 4, 3, 1, 1, 1, '#f5cd2f'),
      brick('dino-spike-3', 4, 6, 3, 1, 1, 1, '#f5cd2f'),
    ],
  },
  {
    id: 'show-horse',
    name: '展示骏马',
    category: 'animal',
    series: 'tiny-zoo',
    difficulty: '专家',
    size: '18 x 10 x 9',
    tagline: '参考展示马模型，包含草地底座、分段躯干、鬃毛、四肢和尾巴。',
    steps: ['草地底座', '四肢支撑', '分段身体', '颈部和头部', '鬃毛尾巴和五官'],
    bricks: [
      brick('horse-base-1', 1, -2, 0, -2, 6, 4, '#237841'),
      brick('horse-base-2', 1, 4, 0, -1, 6, 4, '#4b9f4a'),
      brick('horse-base-3', 1, 1, 0, 2, 7, 3, '#237841'),
      brick('horse-flower-1', 1, 7, 1, 2, 1, 1, '#f5cd2f'),
      brick('horse-flower-2', 1, 5, 1, 3, 1, 1, '#c870a0'),
      brick('horse-leg-1', 2, 0, 1, 0, 1, 1, '#582a12'),
      brick('horse-leg-2', 2, 2, 1, 0, 1, 1, '#aa7f2e'),
      brick('horse-leg-3', 2, 6, 1, 0, 1, 1, '#aa7f2e'),
      brick('horse-leg-4', 2, 8, 1, 0, 1, 1, '#582a12'),
      { id: 'horse-shin-1', step: 2, x: 0, y: 0.8, z: 0, w: 1, d: 1, h: 1.6, color: '#f2f3f2', shape: 'barY', radius: 0.18 },
      { id: 'horse-shin-2', step: 2, x: 2, y: 0.8, z: 0, w: 1, d: 1, h: 1.4, color: '#f2f3f2', shape: 'barY', radius: 0.18 },
      { id: 'horse-shin-3', step: 2, x: 6, y: 0.8, z: 0, w: 1, d: 1, h: 1.5, color: '#f2f3f2', shape: 'barY', radius: 0.18 },
      { id: 'horse-shin-4', step: 2, x: 8, y: 0.8, z: 0, w: 1, d: 1, h: 1.6, color: '#f2f3f2', shape: 'barY', radius: 0.18 },
      brick('horse-body-1', 3, 0, 3, -1, 4, 3, '#aa7f2e'),
      brick('horse-body-2', 3, 4, 3, -1, 4, 3, '#aa7f2e'),
      brick('horse-body-3', 3, 2, 4, -1, 5, 3, '#f8b333'),
      { id: 'horse-rib-1', step: 3, x: 1, y: 4, z: -1.35, w: 2.2, d: 1, h: 0.36, color: '#c870a0', shape: 'slope', rz: -0.18 },
      { id: 'horse-rib-2', step: 3, x: 5, y: 4, z: -1.35, w: 2.2, d: 1, h: 0.36, color: '#c870a0', shape: 'slope', rz: 0.18 },
      brick('horse-neck-1', 4, 7, 4, 0, 2, 2, '#aa7f2e'),
      brick('horse-neck-2', 4, 8, 5, 0, 2, 2, '#f8b333'),
      brick('horse-head-1', 4, 9, 6, -1, 3, 2, '#aa7f2e'),
      brick('horse-muzzle', 4, 11, 5, -1, 2, 1, '#a0a5a9'),
      brick('horse-ear-1', 5, 9, 7, -1, 1, 1, '#582a12'),
      brick('horse-ear-2', 5, 10, 7, 0, 1, 1, '#582a12'),
      brick('horse-eye', 5, 10, 7, -1, 1, 1, '#161616'),
      { id: 'horse-mane-1', step: 5, x: 7, y: 5, z: 1, w: 1, d: 1, h: 0.8, color: '#e4cd9e', shape: 'cone', rx: 0.55 },
      { id: 'horse-mane-2', step: 5, x: 8, y: 6, z: 1, w: 1, d: 1, h: 0.8, color: '#e4cd9e', shape: 'cone', rx: 0.55 },
      { id: 'horse-mane-3', step: 5, x: 9, y: 6, z: 1, w: 1, d: 1, h: 0.8, color: '#e4cd9e', shape: 'cone', rx: 0.55 },
      { id: 'horse-tail-1', step: 5, x: -2, y: 3, z: 0, w: 3.2, d: 1, h: 0.36, color: '#e4cd9e', shape: 'barX', rz: -0.45 },
      { id: 'horse-tail-2', step: 5, x: -3, y: 2, z: 0, w: 2.5, d: 1, h: 0.36, color: '#e4cd9e', shape: 'barX', rz: -0.75 },
    ],
  },
  {
    id: 'raptor',
    name: '火焰迅猛龙',
    category: 'animal',
    series: 'tiny-zoo',
    difficulty: '专家',
    size: '20 x 8 x 8',
    tagline: '参考恐龙套装，强调长尾、张嘴、利爪和红黄分色装甲。',
    steps: ['长尾和身体骨架', '腿部关节', '胸腹装甲', '头部和张嘴', '利爪与巢穴'],
    bricks: [
      brick('raptor-tail-1', 1, -5, 2, 0, 4, 1, '#c4281b'),
      brick('raptor-tail-2', 1, -3, 2, 0, 4, 1, '#ff8014'),
      brick('raptor-tail-tip', 1, -7, 2, 0, 2, 1, '#f5cd2f'),
      brick('raptor-body-1', 1, 0, 2, -1, 5, 3, '#c4281b'),
      brick('raptor-body-2', 1, 2, 3, -1, 4, 3, '#ff8014'),
      brick('raptor-back-1', 1, 1, 4, -1, 4, 2, '#81007b'),
      brick('raptor-leg-1', 2, 0, 0, -1, 1, 2, '#81007b'),
      brick('raptor-leg-2', 2, 4, 0, -1, 1, 2, '#81007b'),
      { id: 'raptor-thigh-1', step: 2, x: 0, y: 1, z: -1, w: 2.2, d: 1, h: 0.45, color: '#c4281b', shape: 'slope', rz: -0.65 },
      { id: 'raptor-thigh-2', step: 2, x: 4, y: 1, z: -1, w: 2.2, d: 1, h: 0.45, color: '#c4281b', shape: 'slope', rz: 0.65 },
      { id: 'raptor-claw-1', step: 2, x: -0.2, y: 0, z: -2, w: 1, d: 1, h: 0.55, color: '#161616', shape: 'cone', rx: Math.PI / 2 },
      { id: 'raptor-claw-2', step: 2, x: 4.8, y: 0, z: -2, w: 1, d: 1, h: 0.55, color: '#161616', shape: 'cone', rx: Math.PI / 2 },
      brick('raptor-belly', 3, 2, 2, -2, 4, 1, '#f5cd2f'),
      brick('raptor-neck-1', 3, 5, 3, -1, 2, 2, '#c4281b'),
      brick('raptor-neck-2', 3, 6, 4, -1, 2, 2, '#ff8014'),
      brick('raptor-head-top', 4, 7, 5, -1, 3, 2, '#c4281b'),
      brick('raptor-head-jaw', 4, 8, 4, -2, 3, 1, '#f5cd2f'),
      brick('raptor-eye', 4, 8, 6, -1, 1, 1, '#4b9f4a'),
      { id: 'raptor-tooth-1', step: 4, x: 8, y: 4, z: -2.5, w: 1, d: 1, h: 0.45, color: '#f2f3f2', shape: 'cone', rx: Math.PI },
      { id: 'raptor-tooth-2', step: 4, x: 9, y: 4, z: -2.5, w: 1, d: 1, h: 0.45, color: '#f2f3f2', shape: 'cone', rx: Math.PI },
      { id: 'raptor-arm-1', step: 5, x: 5, y: 2, z: -2, w: 2, d: 1, h: 0.28, color: '#81007b', shape: 'barX', rz: -0.55 },
      { id: 'raptor-arm-2', step: 5, x: 5, y: 2, z: 1, w: 2, d: 1, h: 0.28, color: '#81007b', shape: 'barX', rz: 0.55 },
      { id: 'raptor-hand-1', step: 5, x: 6.6, y: 1.6, z: -2, w: 1, d: 1, h: 0.35, color: '#161616', shape: 'cone', rx: Math.PI / 2 },
      { id: 'raptor-hand-2', step: 5, x: 6.6, y: 1.6, z: 1, w: 1, d: 1, h: 0.35, color: '#161616', shape: 'cone', rx: Math.PI / 2 },
      brick('raptor-nest', 5, 8, 0, 2, 4, 2, '#aa7f2e'),
      brick('raptor-egg-1', 5, 8, 1, 2, 1, 1, '#e4cd9e'),
      brick('raptor-egg-2', 5, 10, 1, 2, 1, 1, '#e4cd9e'),
    ],
  },
  {
    id: 'studio-cat',
    name: '精细灰猫',
    category: 'animal',
    series: 'tiny-zoo',
    difficulty: '专家',
    size: '13 x 9 x 9',
    tagline: '参考灰猫模型，加入分色脸、弯尾、胡须、玩具球和猫碗。',
    steps: ['地面道具', '身体和四肢', '头部和耳朵', '脸部细节', '尾巴胡须和玩具'],
    bricks: [
      brick('cat2-base-1', 1, -3, 0, -2, 5, 3, '#f8b333'),
      brick('cat2-bowl', 1, 7, 0, 2, 3, 2, '#f5cd2f'),
      brick('cat2-ball-1', 1, -5, 1, -1, 2, 2, '#ff8014'),
      { id: 'cat2-string', step: 1, x: -3, y: 1, z: -1, w: 4, d: 1, h: 0.16, color: '#ff8014', shape: 'barX', rz: -0.25 },
      brick('cat2-body-1', 2, 0, 2, 0, 4, 3, '#a0a5a9'),
      brick('cat2-body-2', 2, 3, 2, 0, 3, 3, '#6c6e68'),
      brick('cat2-chest', 2, 1, 3, -1, 3, 1, '#f2f3f2'),
      brick('cat2-leg-1', 2, 0, 0, -1, 1, 1, '#f2f3f2'),
      brick('cat2-leg-2', 2, 3, 0, -1, 1, 1, '#f2f3f2'),
      brick('cat2-leg-3', 2, 4, 0, 2, 1, 1, '#f2f3f2'),
      brick('cat2-head-1', 3, 1, 4, -1, 4, 3, '#a0a5a9'),
      brick('cat2-head-2', 3, 2, 5, -1, 2, 3, '#6c6e68'),
      brick('cat2-ear-1', 3, 1, 6, -1, 1, 1, '#6c6e68'),
      brick('cat2-ear-2', 3, 4, 6, -1, 1, 1, '#6c6e68'),
      brick('cat2-ear-pink-1', 3, 1, 7, -1, 1, 1, '#c870a0'),
      brick('cat2-ear-pink-2', 3, 4, 7, -1, 1, 1, '#c870a0'),
      brick('cat2-eye-1', 4, 2, 6, -2, 1, 1, '#5a93db'),
      brick('cat2-eye-2', 4, 4, 6, -2, 1, 1, '#5a93db'),
      brick('cat2-nose', 4, 3, 5, -2, 1, 1, '#c870a0'),
      brick('cat2-mouth', 4, 3, 4, -2, 1, 1, '#161616'),
      { id: 'cat2-whisker-1', step: 5, x: 0.2, y: 5, z: -2.4, w: 2.4, d: 1, h: 0.12, color: '#f2f3f2', shape: 'barX', rz: 0.2 },
      { id: 'cat2-whisker-2', step: 5, x: 0.2, y: 4.5, z: -2.4, w: 2.4, d: 1, h: 0.12, color: '#f2f3f2', shape: 'barX', rz: -0.2 },
      { id: 'cat2-whisker-3', step: 5, x: 4.2, y: 5, z: -2.4, w: 2.4, d: 1, h: 0.12, color: '#f2f3f2', shape: 'barX', rz: -0.2 },
      { id: 'cat2-tail-1', step: 5, x: 5.5, y: 2.6, z: 2, w: 1, d: 3, h: 0.3, color: '#6c6e68', shape: 'barZ', rx: 0.35 },
      { id: 'cat2-tail-2', step: 5, x: 5.8, y: 4, z: 4, w: 1, d: 2, h: 0.3, color: '#161616', shape: 'barZ', rx: -0.6 },
      brick('cat2-mouse', 5, -2, 1, 1, 2, 1, '#5a93db'),
    ],
  },
  {
    id: 'mini-ferrari',
    name: '\u8ff7\u4f60\u7ea2\u8272\u8dd1\u8f66',
    category: 'vehicle',
    series: 'speed-garage',
    difficulty: '\u8fdb\u9636',
    size: '18 x 8 x 5',
    tagline: '\u53c2\u8003\u7ea2\u8272\u8d85\u8dd1\u79ef\u6728\u56fe\u7eb8\uff0c\u5305\u542b\u957f\u8f66\u5934\u3001\u9ed1\u8272\u5ea7\u8231\u3001\u5c3e\u7ffc\u3001\u8f6e\u6bc2\u548c\u900f\u660e\u8f66\u706f\u3002',
    steps: [
      '\u5e95\u76d8\u548c\u8f74\u8ddd',
      '\u4f4e\u8db4\u8f66\u5934',
      '\u8f66\u8eab\u4fa7\u9762\u548c\u8fdb\u6c14\u53e3',
      '\u9ed1\u8272\u5ea7\u8231\u548c\u5f15\u64ce\u76d6',
      '\u5c3e\u7ffc\u548c\u8f66\u5c3e',
      '\u8f6e\u80ce\u3001\u706f\u7ec4\u548c\u7ec6\u8282',
    ],
    bricks: [
      brick('f40-base-1', 1, 1, 0, 1, 12, 6, '#161616'),
      brick('f40-base-2', 1, 0, 0, 2, 15, 4, '#c4281b'),
      brick('f40-front-axle', 1, 3, 0, 0, 1, 8, '#05131d'),
      brick('f40-rear-axle', 1, 12, 0, 0, 1, 8, '#05131d'),
      brick('f40-nose-1', 2, -2, 0.35, 2, 3, 4, '#c4281b'),
      brick('f40-nose-2', 2, 1, 0.75, 1, 4, 6, '#c4281b'),
      brick('f40-hood-left', 2, 4, 1.15, 1, 4, 2, '#c4281b'),
      brick('f40-hood-right', 2, 4, 1.15, 5, 4, 2, '#c4281b'),
      { id: 'f40-hood-center', step: 2, x: 4, y: 1.35, z: 3, w: 4, d: 2, h: 0.2, color: '#c4281b', shape: 'tile' },
      { id: 'f40-front-lip', step: 2, x: -2.4, y: 0.95, z: 2, w: 1.2, d: 4, h: 0.22, color: '#05131d', shape: 'tile' },
      brick('f40-side-left-1', 3, 5, 1, 0, 6, 1, '#c4281b'),
      brick('f40-side-right-1', 3, 5, 1, 7, 6, 1, '#c4281b'),
      brick('f40-door-left', 3, 7, 1.45, 0, 3, 1, '#c4281b'),
      brick('f40-door-right', 3, 7, 1.45, 7, 3, 1, '#c4281b'),
      { id: 'f40-left-intake', step: 3, x: 10, y: 1.55, z: -0.05, w: 2, d: 0.7, h: 0.24, color: '#05131d', shape: 'tile' },
      { id: 'f40-right-intake', step: 3, x: 10, y: 1.55, z: 7.35, w: 2, d: 0.7, h: 0.24, color: '#05131d', shape: 'tile' },
      { id: 'f40-side-stripe-left', step: 3, x: 6, y: 1.85, z: -0.08, w: 5.2, d: 0.45, h: 0.18, color: '#161616', shape: 'barX', rz: -0.18 },
      { id: 'f40-side-stripe-right', step: 3, x: 6, y: 1.85, z: 7.62, w: 5.2, d: 0.45, h: 0.18, color: '#161616', shape: 'barX', rz: 0.18 },
      brick('f40-cabin-back', 4, 10, 2, 2, 3, 4, '#c4281b'),
      { id: 'f40-windshield', step: 4, x: 7.4, y: 2.1, z: 2, w: 4.2, d: 4, h: 0.7, color: '#05131d', shape: 'canopy', rz: -0.12 },
      { id: 'f40-roof', step: 4, x: 9, y: 2.9, z: 2, w: 3.6, d: 4, h: 0.28, color: '#05131d', shape: 'tile' },
      { id: 'f40-engine-cover', step: 4, x: 12, y: 2.25, z: 2, w: 4, d: 4, h: 0.18, color: '#05131d', shape: 'grille' },
      brick('f40-tail-base', 5, 13, 1, 1, 4, 6, '#c4281b'),
      brick('f40-tail-wall', 5, 16, 1.4, 1, 2, 6, '#c4281b'),
      { id: 'f40-spoiler-left-post', step: 5, x: 14.3, y: 2.1, z: 1.1, w: 0.5, d: 1, h: 0.8, color: '#c4281b', shape: 'barY', radius: 0.18 },
      { id: 'f40-spoiler-right-post', step: 5, x: 14.3, y: 2.1, z: 5.9, w: 0.5, d: 1, h: 0.8, color: '#c4281b', shape: 'barY', radius: 0.18 },
      { id: 'f40-spoiler-wing', step: 5, x: 14, y: 3.1, z: 0.6, w: 4.2, d: 6.8, h: 0.3, color: '#c4281b', shape: 'tile' },
      { id: 'f40-rear-grille', step: 5, x: 17.8, y: 1.7, z: 2, w: 0.35, d: 4, h: 1.2, color: '#05131d', shape: 'grille' },
      { id: 'f40-wheel-fl', step: 6, x: 3, y: 0.25, z: -0.35, w: 1, d: 1, h: 0.5, color: '#161616', shape: 'wheel', rx: Math.PI / 2, radius: 0.82 },
      { id: 'f40-wheel-fr', step: 6, x: 3, y: 0.25, z: 7.35, w: 1, d: 1, h: 0.5, color: '#161616', shape: 'wheel', rx: Math.PI / 2, radius: 0.82 },
      { id: 'f40-wheel-rl', step: 6, x: 12, y: 0.25, z: -0.35, w: 1, d: 1, h: 0.55, color: '#161616', shape: 'wheel', rx: Math.PI / 2, radius: 0.9 },
      { id: 'f40-wheel-rr', step: 6, x: 12, y: 0.25, z: 7.35, w: 1, d: 1, h: 0.55, color: '#161616', shape: 'wheel', rx: Math.PI / 2, radius: 0.9 },
      { id: 'f40-headlight-left', step: 6, x: -1.8, y: 1.05, z: 1.1, w: 1.2, d: 1.1, h: 0.2, color: '#e4cd9e', shape: 'glass' },
      { id: 'f40-headlight-right', step: 6, x: -1.8, y: 1.05, z: 5.8, w: 1.2, d: 1.1, h: 0.2, color: '#e4cd9e', shape: 'glass' },
      { id: 'f40-tail-light-left', step: 6, x: 18.1, y: 1.5, z: 1.2, w: 0.3, d: 1.2, h: 0.5, color: '#f8b333', shape: 'glass' },
      { id: 'f40-tail-light-right', step: 6, x: 18.1, y: 1.5, z: 5.6, w: 0.3, d: 1.2, h: 0.5, color: '#f8b333', shape: 'glass' },
    ],
  },
  {
    id: 'scout-mech',
    name: '侦察机甲',
    category: 'mecha',
    series: 'mech-squad',
    difficulty: '进阶',
    size: '8 x 6 x 7',
    tagline: '轻型机甲单位，左右机械臂适合做步骤演示。',
    steps: ['双腿底盘', '躯干', '驾驶舱', '机械臂'],
    bricks: [
      brick('mech-foot-1', 1, 0, 0, 0, 2, 3, '#161616'),
      brick('mech-foot-2', 1, 4, 0, 0, 2, 3, '#161616'),
      brick('mech-leg-1', 1, 1, 1, 1, 1, 2, '#6c6e68'),
      brick('mech-leg-2', 1, 4, 1, 1, 1, 2, '#6c6e68'),
      brick('mech-hip', 2, 1, 2, 1, 4, 2, '#a0a5a9'),
      brick('mech-torso', 2, 1, 3, 0, 4, 3, '#0d69ab'),
      brick('mech-core', 3, 2, 4, 0, 2, 2, '#5a93db'),
      brick('mech-top', 3, 1, 5, 1, 4, 1, '#a0a5a9'),
      brick('mech-arm-1', 4, -1, 3, 1, 2, 1, '#6c6e68'),
      brick('mech-arm-2', 4, 5, 3, 1, 2, 1, '#6c6e68'),
      brick('mech-tool-1', 4, -2, 2, 1, 1, 1, '#c4281b'),
      brick('mech-tool-2', 4, 7, 2, 1, 1, 1, '#f5cd2f'),
    ],
  },
  {
    id: 'crawler-mech',
    name: '履带机甲',
    category: 'mecha',
    series: 'mech-squad',
    difficulty: '专家',
    size: '10 x 8 x 6',
    tagline: '履带底盘加炮塔，适合展示机械主题系列。',
    steps: ['履带', '底盘', '炮塔', '传感器'],
    bricks: [
      brick('crawler-track-1', 1, 0, 0, 0, 4, 2, '#161616'),
      brick('crawler-track-2', 1, 0, 0, 4, 4, 2, '#161616'),
      brick('crawler-track-3', 1, 4, 0, 0, 4, 2, '#161616'),
      brick('crawler-track-4', 1, 4, 0, 4, 4, 2, '#161616'),
      brick('crawler-base-1', 2, 1, 1, 1, 6, 4, '#6c6e68'),
      brick('crawler-base-2', 2, 2, 2, 2, 4, 2, '#a0a5a9'),
      brick('crawler-turret', 3, 3, 3, 2, 2, 2, '#0d69ab'),
      brick('crawler-cannon-1', 3, 5, 3, 2, 4, 1, '#6c6e68'),
      brick('crawler-cannon-2', 3, 8, 3, 2, 1, 1, '#161616'),
      brick('crawler-sensor-1', 4, 3, 4, 1, 1, 1, '#c4281b'),
      brick('crawler-sensor-2', 4, 4, 4, 3, 1, 1, '#f5cd2f'),
      brick('crawler-antenna', 4, 2, 4, 4, 1, 1, '#05131d'),
    ],
  },
  {
    id: 'bonsai',
    name: '积木盆栽',
    category: 'plant',
    series: 'brick-garden',
    difficulty: '入门',
    size: '7 x 7 x 7',
    tagline: '桌面小盆栽，适合做温柔的展示模型。',
    steps: ['花盆', '树干', '叶冠', '点缀'],
    bricks: [
      brick('bonsai-pot-1', 1, 0, 0, 0, 4, 4, '#aa7f2e'),
      brick('bonsai-pot-2', 1, 1, 1, 1, 2, 2, '#582a12'),
      brick('bonsai-trunk-1', 2, 1, 2, 1, 2, 2, '#582a12'),
      brick('bonsai-trunk-2', 2, 2, 3, 2, 1, 1, '#582a12'),
      brick('bonsai-leaf-1', 3, -1, 4, 0, 3, 2, '#237841'),
      brick('bonsai-leaf-2', 3, 2, 4, 0, 3, 2, '#4b9f4a'),
      brick('bonsai-leaf-3', 3, 0, 5, 2, 4, 2, '#237841'),
      brick('bonsai-leaf-4', 3, 1, 4, 3, 3, 2, '#4b9f4a'),
      brick('bonsai-dot-1', 4, 0, 6, 1, 1, 1, '#c870a0'),
      brick('bonsai-dot-2', 4, 3, 5, 2, 1, 1, '#f5cd2f'),
    ],
  },
  {
    id: 'flower',
    name: '像素花朵',
    category: 'plant',
    series: 'brick-garden',
    difficulty: '进阶',
    size: '8 x 6 x 8',
    tagline: '垂直花茎与花瓣结构，适合做颜色实验。',
    steps: ['底座', '花茎', '叶片', '花瓣'],
    bricks: [
      brick('flower-base', 1, 1, 0, 1, 4, 4, '#aa7f2e'),
      brick('flower-soil', 1, 2, 1, 2, 2, 2, '#582a12'),
      brick('flower-stem-1', 2, 2, 2, 2, 1, 1, '#237841'),
      brick('flower-stem-2', 2, 2, 3, 2, 1, 1, '#237841'),
      brick('flower-stem-3', 2, 2, 4, 2, 1, 1, '#237841'),
      brick('flower-leaf-1', 3, 0, 3, 2, 2, 1, '#4b9f4a'),
      brick('flower-leaf-2', 3, 3, 3, 2, 2, 1, '#4b9f4a'),
      brick('flower-petal-1', 4, 1, 5, 1, 1, 2, '#c4281b'),
      brick('flower-petal-2', 4, 3, 5, 1, 1, 2, '#c4281b'),
      brick('flower-petal-3', 4, 2, 6, 0, 1, 2, '#c870a0'),
      brick('flower-petal-4', 4, 2, 6, 3, 1, 2, '#c870a0'),
      brick('flower-core', 4, 2, 5, 2, 1, 1, '#f5cd2f'),
    ],
  },
];

export const THEME_SERIES = [
  {
    id: 'speed-garage',
    name: '\u901f\u5ea6\u8f66\u5e93',
    description: '\u8dd1\u8f66\u3001\u5c3e\u7ffc\u548c\u4f4e\u8db4\u8f66\u8eab\u7684\u7ec4\u5408\u7ec3\u4e60\u3002',
    blueprintIds: ['mini-ferrari'],
  },
  {
    id: 'tiny-zoo',
    name: '动物工坊',
    description: '参考复杂动物套装，展示身体曲线、四肢关节和细节装饰。',
    blueprintIds: ['show-horse', 'raptor', 'studio-cat', 'cat', 'dino'],
  },
  {
    id: 'mech-squad',
    name: '机甲小队',
    description: '机械结构、履带和武器模块的组合练习。',
    blueprintIds: ['scout-mech', 'crawler-mech'],
  },
  {
    id: 'brick-garden',
    name: '积木花房',
    description: '盆栽、花朵和柔和配色的展示系列。',
    blueprintIds: ['bonsai', 'flower'],
  },
];
