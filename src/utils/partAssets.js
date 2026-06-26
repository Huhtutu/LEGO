import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export const PART_ASSET_CATALOG = {
  'brick-1x1': { family: 'brick', fallback: 'roundedBrick', size: [1, 1], assetPath: '' },
  'brick-1x2': { family: 'brick', fallback: 'roundedBrick', size: [1, 2], assetPath: '' },
  'brick-2x2': { family: 'brick', fallback: 'roundedBrick', size: [2, 2], assetPath: '' },
  'brick-2x4': { family: 'brick', fallback: 'roundedBrick', size: [2, 4], assetPath: '' },
  plate: { family: 'plate', fallback: 'roundedPlate', assetPath: '' },
  slope: { family: 'slope', fallback: 'slopedBrick', assetPath: '' },
  tile: { family: 'tile', fallback: 'roundedTile', assetPath: '' },
  canopy: { family: 'transparent', fallback: 'glassCanopy', assetPath: '' },
  glass: { family: 'transparent', fallback: 'glassTile', assetPath: '' },
  wheel: { family: 'rubber', fallback: 'wheel', assetPath: '' },
  grille: { family: 'detail', fallback: 'grille', assetPath: '' },
  cone: { family: 'detail', fallback: 'cone', assetPath: '' },
  bar: { family: 'connector', fallback: 'bar', assetPath: '' },
};

const gltfLoader = new GLTFLoader();
const partAssetCache = new Map();

export function getPartAssetMeta(partId) {
  return PART_ASSET_CATALOG[partId] || PART_ASSET_CATALOG.plate;
}

export async function loadPartAsset(partId) {
  const meta = getPartAssetMeta(partId);
  if (!meta.assetPath) return null;
  if (!partAssetCache.has(partId)) {
    partAssetCache.set(partId, gltfLoader.loadAsync(meta.assetPath));
  }
  const gltf = await partAssetCache.get(partId);
  return gltf.scene.clone(true);
}
