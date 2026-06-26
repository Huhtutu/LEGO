import React, { useEffect, useMemo, useState } from 'react';
import { STLExporter } from 'three/examples/jsm/exporters/STLExporter.js';
import {
  ArrowLeft,
  Blocks,
  Car,
  Cat,
  Cuboid,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Eye,
  Flower2,
  Grid3X3,
  Home,
  ImageUp,
  Layers,
  Palette,
  PencilRuler,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import ThreePreview from './components/ThreePreview.jsx';
import {
  BLUEPRINT_CATEGORIES,
  BRICK_BLUEPRINTS,
  COLOR_STYLES,
  LEGO_PALETTE,
  SAMPLE_IMAGES,
  THEME_SERIES,
} from './data/blueprints.js';
import { createSampleImage, DEFAULT_GRID, processImage } from './utils/imageProcessing.js';
import { createBlueprintStlMesh, createPixelStlMesh } from './utils/modelFactory.js';

const VIEW_CATALOG = 'catalog';
const VIEW_PRODUCT = 'product';
const VIEW_PIXEL = 'pixel';
const VIEW_EDITOR = 'editor';

const RENDER_STYLES = [
  { id: 'classic', name: '快速预览', note: '轻量几何，适合编辑和分步查看' },
  { id: 'realistic', name: '写实预览', note: 'PBR 塑料、透明件、软阴影和棚拍光感' },
];

const navItems = [
  { id: VIEW_CATALOG, label: '产品库', icon: Home },
  { id: VIEW_PIXEL, label: '像素板', icon: ImageUp },
  { id: VIEW_EDITOR, label: '编辑器', icon: PencilRuler },
];

const categoryIcons = {
  animal: Cat,
  vehicle: Car,
  duplo: Cuboid,
  mecha: Blocks,
  plant: Flower2,
  zodiac: Sparkles,
};

const featureBlueprintIds = [
  'peace-lily-inspired',
  'zodiac-dragon',
  'zodiac-tiger',
  'scout-mech',
  'corvette-stingray',
  'duplo-bird',
];

function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function cloneBricks(bricks) {
  return bricks.map((brick) => ({ ...brick }));
}

function getBlueprintById(id) {
  return BRICK_BLUEPRINTS.find((blueprint) => blueprint.id === id) || BRICK_BLUEPRINTS[0];
}

function getCategoryName(categoryId) {
  return BLUEPRINT_CATEGORIES.find((category) => category.id === categoryId)?.name || categoryId;
}

function getProductMeta(blueprint) {
  const pieces = blueprint.bricks.reduce((total, brick) => {
    const base = Math.max(1, Math.round((brick.w || 1) * (brick.d || 1)));
    return total + base;
  }, 0);
  const minutes = Math.max(30, blueprint.steps.length * 18 + Math.round(blueprint.bricks.length * 2.5));
  const age = blueprint.difficulty.includes('专家') ? '14+' : '8+';
  return {
    pieces: blueprint.pieceCount || pieces,
    minutes: blueprint.buildMinutes || minutes,
    age: blueprint.ageRange || age,
  };
}

function groupStepParts(bricks) {
  const groups = new Map();
  bricks.forEach((brick) => {
    const key = `${brick.shape || 'brick'}-${brick.w || 1}-${brick.d || 1}-${brick.h || ''}-${brick.color}`;
    const current = groups.get(key) || { ...brick, count: 0 };
    current.count += 1;
    groups.set(key, current);
  });
  return [...groups.values()];
}

function getZodiacGlyph(id) {
  return ({
    'zodiac-rat': '鼠',
    'zodiac-ox': '牛',
    'zodiac-tiger': '虎',
    'zodiac-rabbit': '兔',
    'zodiac-dragon': '龙',
    'zodiac-snake': '蛇',
    'zodiac-horse': '马',
    'zodiac-goat': '羊',
    'zodiac-monkey': '猴',
    'zodiac-rooster': '鸡',
    'zodiac-dog': '狗',
    'zodiac-pig': '猪',
  })[id] || '生';
}

function getZodiacParts(id) {
  const common = [
    <span className="zodiac-base" key="base" />,
    <span className="zodiac-body" key="body" />,
    <span className="zodiac-head" key="head" />,
    <span className="zodiac-eye" key="eye" />,
  ];
  const variants = {
    'zodiac-rat': [
      <span className="zodiac-ear round left" key="ear-left" />,
      <span className="zodiac-ear round right" key="ear-right" />,
      <span className="zodiac-tail long" key="tail" />,
    ],
    'zodiac-ox': [
      <span className="zodiac-horn left" key="horn-left" />,
      <span className="zodiac-horn right" key="horn-right" />,
      <span className="zodiac-snout wide" key="snout" />,
    ],
    'zodiac-tiger': [
      <span className="zodiac-stripe one" key="stripe-one" />,
      <span className="zodiac-stripe two" key="stripe-two" />,
      <span className="zodiac-ear point left" key="ear-left" />,
      <span className="zodiac-ear point right" key="ear-right" />,
      <span className="zodiac-tail lifted" key="tail" />,
    ],
    'zodiac-rabbit': [
      <span className="zodiac-long-ear left" key="ear-left" />,
      <span className="zodiac-long-ear right" key="ear-right" />,
      <span className="zodiac-tail puff" key="tail" />,
    ],
    'zodiac-dragon': [
      <span className="zodiac-spine one" key="spine-one" />,
      <span className="zodiac-spine two" key="spine-two" />,
      <span className="zodiac-spine three" key="spine-three" />,
      <span className="zodiac-whisker" key="whisker" />,
      <span className="zodiac-tail wave" key="tail" />,
    ],
    'zodiac-snake': [
      <span className="zodiac-coil one" key="coil-one" />,
      <span className="zodiac-coil two" key="coil-two" />,
      <span className="zodiac-tongue" key="tongue" />,
    ],
    'zodiac-horse': [
      <span className="zodiac-mane" key="mane" />,
      <span className="zodiac-tail lifted" key="tail" />,
      <span className="zodiac-leg long left" key="leg-left" />,
      <span className="zodiac-leg long right" key="leg-right" />,
    ],
    'zodiac-goat': [
      <span className="zodiac-horn curl left" key="horn-left" />,
      <span className="zodiac-horn curl right" key="horn-right" />,
      <span className="zodiac-beard" key="beard" />,
    ],
    'zodiac-monkey': [
      <span className="zodiac-face-patch" key="face" />,
      <span className="zodiac-ear round left" key="ear-left" />,
      <span className="zodiac-tail curl" key="tail" />,
    ],
    'zodiac-rooster': [
      <span className="zodiac-comb" key="comb" />,
      <span className="zodiac-beak" key="beak" />,
      <span className="zodiac-tail feathers" key="tail" />,
    ],
    'zodiac-dog': [
      <span className="zodiac-ear drop left" key="ear-left" />,
      <span className="zodiac-ear drop right" key="ear-right" />,
      <span className="zodiac-tail lifted" key="tail" />,
      <span className="zodiac-snout" key="snout" />,
    ],
    'zodiac-pig': [
      <span className="zodiac-ear point left" key="ear-left" />,
      <span className="zodiac-ear point right" key="ear-right" />,
      <span className="zodiac-snout round" key="snout" />,
      <span className="zodiac-tail curl" key="tail" />,
    ],
  };

  return [...common, ...(variants[id] || [])];
}

function MiniProductArt({ blueprint }) {
  if (blueprint.image) {
    return (
      <div className={`product-photo-art ${blueprint.heroTone || blueprint.category}`}>
        <img src={blueprint.image} alt={blueprint.name} />
      </div>
    );
  }

  const category = blueprint.category;
  return (
    <div className={`mini-product-art ${category} ${blueprint.heroTone || ''}`}>
      <span className="art-plate" />
      <span className="art-shadow" />
      {category === 'vehicle' && (
        <>
          <span className="car-body" />
          <span className="car-cabin" />
          <span className="car-wing" />
          <span className="wheel front" />
          <span className="wheel rear" />
        </>
      )}
      {category === 'animal' && (
        <>
          <span className="animal-body" />
          <span className="animal-head" />
          <span className="animal-ear left" />
          <span className="animal-ear right" />
          <span className="animal-tail" />
        </>
      )}
      {category === 'mecha' && (
        <>
          <span className="mecha-leg left" />
          <span className="mecha-leg right" />
          <span className="mecha-core" />
          <span className="mecha-arm left" />
          <span className="mecha-arm right" />
        </>
      )}
      {category === 'plant' && (
        <>
          <span className="plant-pot" />
          <span className="plant-stem" />
          <span className="plant-leaf left" />
          <span className="plant-leaf right" />
          <span className="plant-bloom" />
        </>
      )}
      {category === 'duplo' && (
        <>
          <span className={`duplo-block base ${blueprint.heroTone || ''}`} />
          <span className={`duplo-block roof ${blueprint.heroTone || ''}`} />
          <span className="duplo-block small left" />
          <span className="duplo-block small right" />
          <span className="duplo-dot one" />
          <span className="duplo-dot two" />
          <span className="duplo-dot three" />
        </>
      )}
      {category === 'zodiac' && (
        <>
          {getZodiacParts(blueprint.id)}
          <span className="zodiac-glyph">{getZodiacGlyph(blueprint.id)}</span>
        </>
      )}
      <span className="art-studs one" />
      <span className="art-studs two" />
      <span className="art-studs three" />
    </div>
  );
}

function ProductCard({ blueprint, onOpen }) {
  const meta = getProductMeta(blueprint);
  const Icon = categoryIcons[blueprint.category] || Blocks;
  return (
    <button className="product-card" type="button" onClick={() => onOpen(blueprint.id)}>
      <div className="product-image">
        <MiniProductArt blueprint={blueprint} />
      </div>
      <div className="product-copy">
        <span className="product-type"><Icon size={15} /> {getCategoryName(blueprint.category)}</span>
        <strong>{blueprint.name}</strong>
        <p>{blueprint.tagline}</p>
        <div className="product-facts">
          <span>{meta.pieces} pcs</span>
          <span>{meta.minutes} 分钟</span>
          <span>{blueprint.difficulty}</span>
        </div>
        {blueprint.sourceUrl && <span className="source-pill">参考套装</span>}
      </div>
    </button>
  );
}

function Step2DView({ blueprint, currentStep, colorMap = {} }) {
  const visibleBricks = blueprint.bricks.filter((brick) => brick.step <= currentStep);
  const xs = visibleBricks.flatMap((brick) => [brick.x, brick.x + (brick.w || 1)]);
  const zs = visibleBricks.flatMap((brick) => [brick.z, brick.z + (brick.d || 1)]);
  const minX = Math.min(...xs, 0);
  const maxX = Math.max(...xs, 1);
  const minZ = Math.min(...zs, 0);
  const maxZ = Math.max(...zs, 1);
  const unit = 28;
  const width = Math.max(360, (maxX - minX + 2) * unit);
  const height = Math.max(260, (maxZ - minZ + 2) * unit);

  return (
    <div className="step-2d-stage">
      <div className="step-2d-board" style={{ width, height }}>
        {visibleBricks.map((brick) => {
          const left = (brick.x - minX + 1) * unit;
          const top = (brick.z - minZ + 1) * unit;
          const color = colorMap[brick.color] || brick.color;
          return (
            <span
              key={brick.id}
              className={`top-brick ${brick.step === currentStep ? 'current' : ''} ${brick.shape || 'brick'}`}
              style={{
                left,
                top,
                width: Math.max(18, (brick.w || 1) * unit - 4),
                height: Math.max(18, (brick.d || 1) * unit - 4),
                backgroundColor: color,
                zIndex: Math.round((brick.y || 0) * 10 + brick.step),
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

function StepPartsPanel({ blueprint, currentStep, colorMap = {} }) {
  const parts = groupStepParts(blueprint.bricks.filter((brick) => brick.step === currentStep));
  return (
    <aside className="parts-panel">
      <div className="parts-title">
        <strong>{currentStep}/{blueprint.steps.length}</strong>
        <span>本步零件</span>
      </div>
      <div className="parts-list">
        {parts.map((part) => (
          <div className="part-card" key={`${part.id}-${part.count}`}>
            <span
              className={`part-swatch ${part.shape || 'brick'}`}
              style={{ backgroundColor: colorMap[part.color] || part.color }}
            />
            <span>{part.shape || `${part.w || 1}x${part.d || 1}`}</span>
            <strong>{part.count}X</strong>
          </div>
        ))}
      </div>
    </aside>
  );
}

function CatalogView({ activeCategory, setActiveCategory, activeSeries, setActiveSeries, onOpenProduct }) {
  const categories = [{ id: 'all', name: '全部' }, ...BLUEPRINT_CATEGORIES];
  const products = BRICK_BLUEPRINTS.filter((blueprint) => {
    const categoryMatches = activeCategory === 'all' || blueprint.category === activeCategory;
    const seriesMatches = activeSeries === 'all' || blueprint.series === activeSeries;
    return categoryMatches && seriesMatches;
  });
  const featuredBlueprints = featureBlueprintIds
    .map((id) => BRICK_BLUEPRINTS.find((blueprint) => blueprint.id === id))
    .filter(Boolean);

  return (
    <main className="catalog-page">
      <header className="catalog-topbar">
        <div className="brand-lockup">
          <div className="brand-mark">L</div>
          <div>
            <p>MOC BRICK LIBRARY</p>
            <h1>乐高 MOC 产品库</h1>
          </div>
        </div>
        <nav className="catalog-nav" aria-label="乐高分类">
          {categories.map((category) => {
            const Icon = category.id === 'all' ? Grid3X3 : categoryIcons[category.id] || Blocks;
            return (
              <button
                key={category.id}
                type="button"
                className={activeCategory === category.id ? 'active' : ''}
                onClick={() => {
                  setActiveCategory(category.id);
                  setActiveSeries('all');
                }}
              >
                <Icon size={17} />
                {category.name}
              </button>
            );
          })}
        </nav>
      </header>

      <section className="catalog-hero">
        <div>
          <p>按分类或主题系列浏览 MOC 图纸，进入详情后可切换 3D 或 2D 分步搭建。</p>
          <h2>像素风图纸库，直接预览真实积木颗粒</h2>
        </div>
        <div className="hero-metrics">
          <span><strong>{BRICK_BLUEPRINTS.length}</strong> 模型</span>
          <span><strong>{BLUEPRINT_CATEGORIES.length}</strong> 分类</span>
          <span><strong>3D/2D</strong> 步骤</span>
        </div>
      </section>

      <section className="series-strip" aria-label="主题系列">
        <button
          type="button"
          className={activeSeries === 'all' ? 'active' : ''}
          onClick={() => {
            setActiveSeries('all');
            setActiveCategory('all');
          }}
        >
          <strong>全部主题</strong>
          <span>查看完整图纸库</span>
        </button>
        {THEME_SERIES.map((series) => (
          <button
            key={series.id}
            type="button"
            className={activeSeries === series.id ? 'active' : ''}
            onClick={() => {
              setActiveSeries(series.id);
              setActiveCategory('all');
            }}
          >
            <strong>{series.name}</strong>
            <span>{series.blueprintIds.length} 个模型</span>
          </button>
        ))}
      </section>

      <section className="featured-series" aria-label="精选主题图纸">
        <div className="section-title">
          <span>主题精选</span>
          <h3>先从这些系列模型开始</h3>
        </div>
        <div className="featured-grid">
          {featuredBlueprints.map((blueprint) => (
            <button key={blueprint.id} type="button" onClick={() => onOpenProduct(blueprint.id)}>
              <MiniProductArt blueprint={blueprint} />
              <strong>{blueprint.name}</strong>
              <span>{getCategoryName(blueprint.category)}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="product-grid" aria-label="产品列表">
        {products.map((blueprint) => (
          <ProductCard key={blueprint.id} blueprint={blueprint} onOpen={onOpenProduct} />
        ))}
      </section>
    </main>
  );
}

function ProductDetailView({
  blueprint,
  currentStep,
  setCurrentStep,
  instructionMode,
  setInstructionMode,
  renderStyle,
  setRenderStyle,
  selectedStyle,
  styleId,
  setStyleId,
  resetSignal,
  setResetSignal,
  onBack,
  onDownload,
}) {
  const meta = getProductMeta(blueprint);
  const galleryItems = ['成品图', '结构侧面', '步骤预览'];

  return (
    <main className="product-page">
      <header className="product-topbar">
        <button type="button" className="ghost-button" onClick={onBack}>
          <ArrowLeft size={18} />
          返回产品库
        </button>
        <div className="product-actions">
          <button type="button" onClick={() => setResetSignal((value) => value + 1)}>
            <RotateCcw size={17} />
            重置视角
          </button>
          <button type="button" className="primary-action" onClick={onDownload}>
            <Download size={17} />
            下载 STL
          </button>
        </div>
      </header>

      <section className="product-detail">
        <div className="gallery-rail">
          {galleryItems.map((item) => (
            <button key={item} type="button">
              <MiniProductArt blueprint={blueprint} />
              <span>{item}</span>
            </button>
          ))}
        </div>

        <div className="product-hero-image">
          <MiniProductArt blueprint={blueprint} />
        </div>

        <aside className="product-info">
          <p>{getCategoryName(blueprint.category)} / {blueprint.series.toUpperCase()}</p>
          <h1>{blueprint.name}</h1>
          <dl>
            <div><dt>品牌商</dt><dd>乐高 MOC</dd></div>
            <div><dt>商品编号</dt><dd>{blueprint.id}</dd></div>
            <div><dt>年龄段</dt><dd>{meta.age}</dd></div>
            <div><dt>搭建时长</dt><dd>{meta.minutes}分钟</dd></div>
            <div><dt>零件数量</dt><dd>{meta.pieces} pcs</dd></div>
          </dl>
          <strong className="share-tag">免费分享作品</strong>
          {blueprint.sourceUrl && (
            <a className="source-link" href={blueprint.sourceUrl} target="_blank" rel="noreferrer">
              查看参考套装
            </a>
          )}
        </aside>
      </section>

      <section className="instruction-shell">
        <StepPartsPanel blueprint={blueprint} currentStep={currentStep} colorMap={selectedStyle.map} />

        <section className="instruction-viewer">
          <div className="instruction-head">
            <div>
              <span>{currentStep}/{blueprint.steps.length}</span>
              <h2>{blueprint.steps[currentStep - 1]}</h2>
            </div>
            <div className="segmented-control">
              <button type="button" className={instructionMode === '3d' ? 'active' : ''} onClick={() => setInstructionMode('3d')}>
                <Eye size={16} /> 3D
              </button>
              <button type="button" className={instructionMode === '2d' ? 'active' : ''} onClick={() => setInstructionMode('2d')}>
                <Layers size={16} /> 2D
              </button>
            </div>
          </div>

          <div className="instruction-stage">
            {instructionMode === '3d' ? (
              <ThreePreview
                mode="blueprint"
                blueprint={blueprint}
                stepMode
                currentStep={currentStep}
                colorMap={selectedStyle.map}
                resetSignal={resetSignal}
                renderStyle={renderStyle}
              />
            ) : (
              <Step2DView blueprint={blueprint} currentStep={currentStep} colorMap={selectedStyle.map} />
            )}
          </div>

          <div className="instruction-controls">
            <button type="button" disabled={currentStep <= 1} onClick={() => setCurrentStep((step) => Math.max(1, step - 1))}>
              <ChevronLeft size={28} />
            </button>
            <input
              type="range"
              min="1"
              max={blueprint.steps.length}
              value={currentStep}
              onChange={(event) => setCurrentStep(Number(event.target.value))}
            />
            <span>{currentStep}</span>
            <button type="button" disabled={currentStep >= blueprint.steps.length} onClick={() => setCurrentStep((step) => Math.min(blueprint.steps.length, step + 1))}>
              <ChevronRight size={28} />
            </button>
          </div>
        </section>

        <aside className="settings-panel">
          <div className="setting-group">
            <div className="panel-title"><Palette size={17} /> 配色</div>
            <div className="option-grid">
              {COLOR_STYLES.map((style) => (
                <button key={style.id} type="button" className={styleId === style.id ? 'active' : ''} onClick={() => setStyleId(style.id)}>
                  {style.name}
                </button>
              ))}
            </div>
          </div>
          <div className="setting-group">
            <div className="panel-title"><SlidersHorizontal size={17} /> 表现</div>
            <div className="option-grid">
              {RENDER_STYLES.map((style) => (
                <button key={style.id} type="button" className={renderStyle === style.id ? 'active' : ''} onClick={() => setRenderStyle(style.id)}>
                  <strong>{style.name}</strong>
                  <small>{style.note}</small>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default function App() {
  const [view, setView] = useState(VIEW_CATALOG);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSeries, setActiveSeries] = useState('all');
  const [selectedBlueprintId, setSelectedBlueprintId] = useState(BRICK_BLUEPRINTS[0].id);
  const [styleId, setStyleId] = useState(COLOR_STYLES[0].id);
  const [renderStyle, setRenderStyle] = useState(RENDER_STYLES[1].id);
  const [instructionMode, setInstructionMode] = useState('3d');
  const [currentStep, setCurrentStep] = useState(1);
  const [resetSignal, setResetSignal] = useState(0);

  const [imageSource, setImageSource] = useState('');
  const [imageName, setImageName] = useState('小房子示例');
  const [gridSize, setGridSize] = useState(DEFAULT_GRID);
  const [baseHeight, setBaseHeight] = useState(0.5);
  const [studHeight, setStudHeight] = useState(0.22);
  const [colorCount, setColorCount] = useState(12);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [editorBricks, setEditorBricks] = useState(() => cloneBricks(BRICK_BLUEPRINTS[0].bricks));
  const [selectedBrickId, setSelectedBrickId] = useState(BRICK_BLUEPRINTS[0].bricks[0].id);

  const selectedBlueprint = useMemo(() => getBlueprintById(selectedBlueprintId), [selectedBlueprintId]);
  const selectedStyle = useMemo(
    () => COLOR_STYLES.find((style) => style.id === styleId) || COLOR_STYLES[0],
    [styleId],
  );
  const pixelSettings = useMemo(() => ({ baseHeight, studHeight }), [baseHeight, studHeight]);
  const selectedBrick = editorBricks.find((brick) => brick.id === selectedBrickId) || editorBricks[0];

  useEffect(() => {
    setImageSource(createSampleImage(SAMPLE_IMAGES[0]));
  }, []);

  useEffect(() => {
    if (!imageSource) return;
    let cancelled = false;
    setIsProcessing(true);
    setError('');

    processImage(imageSource, gridSize, colorCount)
      .then((nextResult) => {
        if (!cancelled) setResult(nextResult);
      })
      .catch((nextError) => {
        if (!cancelled) setError(nextError.message);
      })
      .finally(() => {
        if (!cancelled) setIsProcessing(false);
      });

    return () => {
      cancelled = true;
    };
  }, [imageSource, gridSize, colorCount]);

  useEffect(() => {
    setCurrentStep(1);
    setEditorBricks(cloneBricks(selectedBlueprint.bricks));
    setSelectedBrickId(selectedBlueprint.bricks[0]?.id || '');
  }, [selectedBlueprint]);

  const openProduct = (blueprintId) => {
    const blueprint = getBlueprintById(blueprintId);
    setSelectedBlueprintId(blueprint.id);
    setActiveCategory(blueprint.category);
    setCurrentStep(1);
    setView(VIEW_PRODUCT);
  };

  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('请上传 JPG、PNG 或 WebP 图片。');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImageSource(reader.result);
      setImageName(file.name);
    };
    reader.onerror = () => setError('图片读取失败，请重试。');
    reader.readAsDataURL(file);
  };

  const loadSample = (sample) => {
    setImageSource(createSampleImage(sample));
    setImageName(`${sample.name}示例`);
  };

  const updateSelectedBrick = (field, value) => {
    setEditorBricks((bricks) => bricks.map((brick) => (
      brick.id === selectedBrickId ? { ...brick, [field]: value } : brick
    )));
  };

  const addEditorBrick = () => {
    const nextBrick = {
      id: `custom-${Date.now()}`,
      step: currentStep,
      x: 0,
      y: currentStep - 1,
      z: 0,
      w: 1,
      d: 1,
      color: LEGO_PALETTE[4],
    };
    setEditorBricks((bricks) => [...bricks, nextBrick]);
    setSelectedBrickId(nextBrick.id);
  };

  const deleteEditorBrick = () => {
    setEditorBricks((bricks) => {
      if (bricks.length <= 1) return bricks;
      const nextBricks = bricks.filter((brick) => brick.id !== selectedBrickId);
      setSelectedBrickId(nextBricks[0]?.id || '');
      return nextBricks;
    });
  };

  const downloadBlueprintStl = () => {
    const mesh = createBlueprintStlMesh(selectedBlueprint, {
      bricksOverride: view === VIEW_EDITOR ? editorBricks : undefined,
    });
    const exporter = new STLExporter();
    const stl = exporter.parse(mesh, { binary: false });
    mesh.geometry.dispose();
    downloadBlob(stl, `${selectedBlueprint.id}-brick-model.stl`, 'model/stl');
  };

  const downloadPixelStl = () => {
    if (!result?.pixels) return;
    const mesh = createPixelStlMesh(result.pixels, pixelSettings);
    const exporter = new STLExporter();
    const stl = exporter.parse(mesh, { binary: false });
    mesh.geometry.dispose();
    downloadBlob(stl, `${imageName.replace(/\.[^.]+$/, '') || 'lego-pixel'}-${gridSize}x${gridSize}.stl`, 'model/stl');
  };

  if (view === VIEW_CATALOG) {
    return (
      <CatalogView
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        activeSeries={activeSeries}
        setActiveSeries={setActiveSeries}
        onOpenProduct={openProduct}
      />
    );
  }

  if (view === VIEW_PRODUCT) {
    return (
      <ProductDetailView
        blueprint={selectedBlueprint}
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
        instructionMode={instructionMode}
        setInstructionMode={setInstructionMode}
        renderStyle={renderStyle}
        setRenderStyle={setRenderStyle}
        selectedStyle={selectedStyle}
        styleId={styleId}
        setStyleId={setStyleId}
        resetSignal={resetSignal}
        setResetSignal={setResetSignal}
        onBack={() => setView(VIEW_CATALOG)}
        onDownload={downloadBlueprintStl}
      />
    );
  }

  return (
    <main className="tool-page">
      <aside className="tool-sidebar">
        <div className="brand-lockup">
          <div className="brand-mark">L</div>
          <div>
            <p>MOC BRICK LIBRARY</p>
            <h1>{view === VIEW_PIXEL ? '像素板生成器' : '图纸编辑器'}</h1>
          </div>
        </div>
        <nav className="tool-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.id} type="button" className={view === item.id ? 'active' : ''} onClick={() => setView(item.id)}>
                <Icon size={17} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {view === VIEW_PIXEL && (
          <>
            <label className="upload-zone">
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleUpload} />
              <ImageUp size={24} />
              <span>上传图片</span>
              <small>JPG、PNG 或 WebP</small>
            </label>
            <div className="sample-row">
              {SAMPLE_IMAGES.map((sample) => (
                <button key={sample.name} type="button" onClick={() => loadSample(sample)}>{sample.name}</button>
              ))}
            </div>
            <div className="setting-group">
              <div className="panel-title"><SlidersHorizontal size={17} /> 参数</div>
              <label className="field">网格精度
                <select value={gridSize} onChange={(event) => setGridSize(Number(event.target.value))}>
                  <option value={24}>24 x 24</option>
                  <option value={32}>32 x 32</option>
                  <option value={48}>48 x 48</option>
                  <option value={64}>64 x 64</option>
                </select>
              </label>
              <label className="field">底板厚度 {baseHeight.toFixed(2)}
                <input type="range" min="0.3" max="1.2" step="0.1" value={baseHeight} onChange={(event) => setBaseHeight(Number(event.target.value))} />
              </label>
              <label className="field">凸点高度 {studHeight.toFixed(2)}
                <input type="range" min="0.12" max="0.55" step="0.05" value={studHeight} onChange={(event) => setStudHeight(Number(event.target.value))} />
              </label>
              <label className="field">颜色数量
                <select value={colorCount} onChange={(event) => setColorCount(Number(event.target.value))}>
                  <option value={8}>8 色</option>
                  <option value={12}>12 色</option>
                  <option value={18}>18 色</option>
                </select>
              </label>
            </div>
            <button type="button" className="primary-action" disabled={!result || isProcessing} onClick={downloadPixelStl}>
              <Download size={17} /> 下载 STL
            </button>
          </>
        )}

        {view === VIEW_EDITOR && (
          <>
            <div className="blueprint-list">
              {BRICK_BLUEPRINTS.map((blueprint) => (
                <button key={blueprint.id} type="button" className={blueprint.id === selectedBlueprint.id ? 'active' : ''} onClick={() => setSelectedBlueprintId(blueprint.id)}>
                  <strong>{blueprint.name}</strong>
                  <span>{blueprint.difficulty} / {blueprint.size}</span>
                </button>
              ))}
            </div>
            {selectedBrick && (
              <div className="setting-group">
                <div className="panel-title"><PencilRuler size={17} /> 积木参数</div>
                <label className="field">选择积木
                  <select value={selectedBrickId} onChange={(event) => setSelectedBrickId(event.target.value)}>
                    {editorBricks.map((brick, index) => (
                      <option key={brick.id} value={brick.id}>{index + 1}. {brick.w}x{brick.d} 第{brick.step}步</option>
                    ))}
                  </select>
                </label>
                <div className="editor-grid">
                  {['x', 'y', 'z', 'w', 'd', 'step', 'h', 'radius'].map((field) => (
                    <label className="field compact-field" key={field}>{field.toUpperCase()}
                      <input
                        type="number"
                        step={field === 'h' || field === 'radius' ? 0.05 : 1}
                        min={field === 'w' || field === 'd' || field === 'step' ? 1 : -8}
                        max={field === 'w' || field === 'd' ? 8 : 20}
                        value={selectedBrick[field] ?? (field === 'h' ? 0.42 : field === 'radius' ? 0.28 : 0)}
                        onChange={(event) => updateSelectedBrick(field, Number(event.target.value))}
                      />
                    </label>
                  ))}
                </div>
                <button type="button" onClick={addEditorBrick}>新增积木</button>
                <button type="button" onClick={deleteEditorBrick}>删除积木</button>
                <button type="button" className="primary-action" onClick={downloadBlueprintStl}>下载 STL</button>
              </div>
            )}
          </>
        )}
      </aside>

      <section className="tool-preview">
        {view === VIEW_PIXEL ? (
          <>
            <ThreePreview
              mode="pixel"
              pixels={result?.pixels}
              pixelSettings={pixelSettings}
              resetSignal={resetSignal}
              renderStyle={renderStyle}
            />
            {isProcessing && <div className="status-layer">正在生成模型...</div>}
            {error && <div className="status-layer error">{error}</div>}
          </>
        ) : (
          <ThreePreview
            mode="blueprint"
            blueprint={{ ...selectedBlueprint, bricks: editorBricks }}
            stepMode
            currentStep={currentStep}
            colorMap={selectedStyle.map}
            bricksOverride={editorBricks}
            resetSignal={resetSignal}
            renderStyle={renderStyle}
          />
        )}
      </section>
    </main>
  );
}
