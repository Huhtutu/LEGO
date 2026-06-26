import {
  BoxGeometry,
  ConeGeometry,
  CylinderGeometry,
  EdgesGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshLambertMaterial,
  MeshPhysicalMaterial,
  Object3D,
  SphereGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { getPartAssetMeta } from './partAssets.js';

const STUD_RADIUS = 0.31;
const BRICK_GAP = 0.04;
const LEGO_UNIT = 1;
const PIXEL_BLOCK_HEIGHT = 0.22;
const BRICK_BODY_HEIGHT = 0.42;
const BRICK_STUD_HEIGHT = 0.18;
const BRICK_LAYER_HEIGHT = BRICK_BODY_HEIGHT + BRICK_STUD_HEIGHT;

const RENDER_STYLE_CLASSIC = 'classic';
const RENDER_STYLE_REALISTIC = 'realistic';

function getDefaultPartId(brick) {
  if (brick.partId) return brick.partId;
  if (brick.shape === 'wheel') return 'wheel';
  if (brick.shape === 'canopy') return 'canopy';
  if (brick.shape === 'glass') return 'glass';
  if (brick.shape === 'grille') return 'grille';
  if (brick.shape === 'cone') return 'cone';
  if (brick.shape === 'petal') return 'petal';
  if (brick.shape === 'leaf') return 'leaf';
  if (brick.shape === 'barX' || brick.shape === 'barY' || brick.shape === 'barZ') return 'bar';
  if (brick.shape === 'slope') return 'slope';
  if (brick.shape === 'tile') return 'tile';
  return `brick-${brick.w || 1}x${brick.d || 1}`;
}

function getMaterialKind(color, options = {}) {
  if (options.transparent) return 'transparent';
  const normalized = String(color).toLowerCase();
  if (normalized === '#161616' || normalized === '#05131d') return 'rubber';
  if (normalized === '#a0a5a9' || normalized === '#6c6e68') return 'metallicPlastic';
  return 'plastic';
}

function createSurfaceMaterial(color, renderStyle = RENDER_STYLE_CLASSIC, options = {}) {
  const materialKind = options.kind || getMaterialKind(color, options);

  if (options.transparent) {
    return new MeshPhysicalMaterial({
      color,
      transparent: true,
      opacity: options.opacity ?? 0.58,
      roughness: 0.08,
      metalness: 0,
      transmission: 0.36,
      thickness: 0.35,
      ior: 1.48,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.8,
    });
  }

  if (renderStyle === RENDER_STYLE_REALISTIC) {
    if (materialKind === 'rubber') {
      return new MeshPhysicalMaterial({
        color,
        roughness: 0.82,
        metalness: 0,
        clearcoat: 0.08,
        clearcoatRoughness: 0.8,
        envMapIntensity: 0.42,
      });
    }

    if (materialKind === 'metallicPlastic') {
      return new MeshPhysicalMaterial({
        color,
        roughness: 0.36,
        metalness: 0.12,
        clearcoat: 0.48,
        clearcoatRoughness: 0.34,
        envMapIntensity: 1.15,
      });
    }

    return new MeshPhysicalMaterial({
      color,
      roughness: 0.3,
      metalness: 0.02,
      clearcoat: 0.74,
      clearcoatRoughness: 0.2,
      sheen: 0.08,
      envMapIntensity: 1.25,
    });
  }

  return new MeshLambertMaterial({ color });
}

function createBrickBoxGeometry(width, height, depth, renderStyle = RENDER_STYLE_CLASSIC, radius = 0.055) {
  if (renderStyle !== RENDER_STYLE_REALISTIC) {
    return new BoxGeometry(width, height, depth);
  }
  const safeRadius = Math.min(radius, width * 0.18, height * 0.28, depth * 0.18);
  return new RoundedBoxGeometry(width, height, depth, 3, safeRadius);
}

function addShadow(mesh) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function getStyledMaterial(materials, color, renderStyle = RENDER_STYLE_CLASSIC) {
  const key = `${renderStyle}:${color}`;
  if (!materials.has(key)) {
    materials.set(key, createSurfaceMaterial(color, renderStyle));
  }
  return materials.get(key);
}

function addRealisticTileDetail(group, x, y, z, width, depth, material) {
  const tile = addShadow(new Mesh(
    new BoxGeometry(Math.max(0.26, width - 0.08), 0.035, Math.max(0.26, depth - 0.08)),
    material,
  ));
  tile.position.set(x, y, z);
  group.add(tile);
}

function addRealisticStuds(group, brick, material, yOffset) {
  for (let sx = 0; sx < brick.w; sx += 1) {
    for (let sz = 0; sz < brick.d; sz += 1) {
      const stud = addShadow(new Mesh(
        new CylinderGeometry(STUD_RADIUS, STUD_RADIUS * 0.94, BRICK_STUD_HEIGHT * 0.82, 24),
        material,
      ));
      stud.position.set(
        brick.x + sx + 0.5,
        brick.y * BRICK_LAYER_HEIGHT + BRICK_BODY_HEIGHT + (BRICK_STUD_HEIGHT * 0.82) / 2 + yOffset,
        brick.z + sz + 0.5,
      );
      group.add(stud);
    }
  }
}

function addShadowBevel(group, x, y, z, material) {
  const bevel = addShadow(new Mesh(new SphereGeometry(0.035, 10, 10), material));
  bevel.position.set(x, y, z);
  group.add(bevel);
}

function getObjectBounds(object) {
  let minX = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let minZ = Number.POSITIVE_INFINITY;
  let maxZ = Number.NEGATIVE_INFINITY;
  let hasBounds = false;

  object.updateMatrixWorld(true);
  object.traverse((child) => {
    if (!child.isMesh) return;
    child.geometry.computeBoundingBox();
    const box = child.geometry.boundingBox.clone().applyMatrix4(child.matrixWorld);
    minX = Math.min(minX, box.min.x);
    maxX = Math.max(maxX, box.max.x);
    minZ = Math.min(minZ, box.min.z);
    maxZ = Math.max(maxZ, box.max.z);
    hasBounds = true;
  });

  return hasBounds ? { minX, maxX, minZ, maxZ } : null;
}

export function createPixelLegoModel(pixels, { baseHeight, studHeight, renderStyle = RENDER_STYLE_CLASSIC }) {
  const group = new Group();
  const size = pixels.length;
  const half = size / 2;
  const materials = new Map();
  const base = addShadow(new Mesh(
    createBrickBoxGeometry(size + 0.2, baseHeight, size + 0.2, renderStyle, 0.09),
    createSurfaceMaterial(renderStyle === RENDER_STYLE_REALISTIC ? '#e4e6e2' : '#d8dbd6', renderStyle),
  ));
  base.position.y = baseHeight / 2;
  group.add(base);

  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      const hex = pixels[row][col];
      const material = getStyledMaterial(materials, hex, renderStyle);
      const block = addShadow(new Mesh(
        createBrickBoxGeometry(
          LEGO_UNIT - (renderStyle === RENDER_STYLE_REALISTIC ? BRICK_GAP * 0.45 : BRICK_GAP),
          PIXEL_BLOCK_HEIGHT,
          LEGO_UNIT - (renderStyle === RENDER_STYLE_REALISTIC ? BRICK_GAP * 0.45 : BRICK_GAP),
          renderStyle,
          0.045,
        ),
        material,
      ));
      block.position.set(col - half + 0.5, baseHeight + PIXEL_BLOCK_HEIGHT / 2, row - half + 0.5);
      group.add(block);

      const stud = addShadow(new Mesh(
        new CylinderGeometry(
          STUD_RADIUS,
          renderStyle === RENDER_STYLE_REALISTIC ? STUD_RADIUS * 0.94 : STUD_RADIUS,
          studHeight,
          renderStyle === RENDER_STYLE_REALISTIC ? 24 : 18,
        ),
        material,
      ));
      stud.position.set(col - half + 0.5, baseHeight + PIXEL_BLOCK_HEIGHT + studHeight / 2, row - half + 0.5);
      group.add(stud);

      if (renderStyle === RENDER_STYLE_REALISTIC) {
        addShadowBevel(group, col - half + 0.18, baseHeight + PIXEL_BLOCK_HEIGHT + 0.02, row - half + 0.18, material);
      }
    }
  }

  group.userData.pixelCount = size * size;
  return group;
}

function applyRotation(mesh, brick) {
  if (brick.rx) mesh.rotation.x += brick.rx;
  if (brick.ry) mesh.rotation.y += brick.ry;
  if (brick.rz) mesh.rotation.z += brick.rz;
}


function makeDecorContainer() {
  const container = new Object3D();
  container.isDecorContainer = true;
  return container;
}

function addWheelPart(group, brick, yOffset, renderStyle) {
  const container = makeDecorContainer();
  const centerX = brick.x + (brick.w || 1) / 2;
  const centerZ = brick.z + (brick.d || 1) / 2;
  const radius = brick.radius || 0.72;
  const thickness = brick.h || 0.5;
  const tireMaterial = createSurfaceMaterial('#161616', renderStyle);
  const rimMaterial = createSurfaceMaterial('#a0a5a9', renderStyle);

  const tire = addShadow(new Mesh(new CylinderGeometry(radius, radius, thickness, 32), tireMaterial));
  tire.rotation.x = Math.PI / 2;
  container.add(tire);

  const rim = addShadow(new Mesh(new CylinderGeometry(radius * 0.52, radius * 0.52, thickness + 0.03, 28), rimMaterial));
  rim.rotation.x = Math.PI / 2;
  container.add(rim);

  if (renderStyle === RENDER_STYLE_REALISTIC) {
    const hub = addShadow(new Mesh(new CylinderGeometry(radius * 0.24, radius * 0.24, thickness + 0.07, 32), rimMaterial));
    hub.rotation.x = Math.PI / 2;
    container.add(hub);
  }

  for (let index = 0; index < 10; index += 1) {
    const spoke = addShadow(new Mesh(new BoxGeometry(radius * 0.76, 0.045, 0.045), rimMaterial));
    spoke.rotation.y = (Math.PI / 10) * index;
    container.add(spoke);
  }

  container.position.set(centerX, brick.y * BRICK_LAYER_HEIGHT + radius + yOffset, centerZ);
  applyRotation(container, brick);
  group.add(container);
  return container;
}

function addCanopyPart(group, brick, yOffset, renderStyle) {
  const material = createSurfaceMaterial(brick.color, renderStyle, { transparent: true, opacity: 0.68 });
  const mesh = addShadow(new Mesh(
    createBrickBoxGeometry((brick.w || 1) - BRICK_GAP, brick.h || 0.7, (brick.d || 1) - BRICK_GAP, renderStyle, 0.08),
    material,
  ));
  mesh.position.set(
    brick.x + (brick.w || 1) / 2,
    brick.y * BRICK_LAYER_HEIGHT + (brick.h || 0.7) / 2 + yOffset,
    brick.z + (brick.d || 1) / 2,
  );
  mesh.rotation.z = -0.14;
  applyRotation(mesh, brick);
  group.add(mesh);
  return mesh;
}

function addGlassPart(group, brick, yOffset, renderStyle) {
  const material = createSurfaceMaterial(brick.color, renderStyle, { transparent: true, opacity: 0.5 });
  const mesh = addShadow(new Mesh(
    createBrickBoxGeometry((brick.w || 1) - BRICK_GAP, brick.h || 0.22, (brick.d || 1) - BRICK_GAP, renderStyle, 0.045),
    material,
  ));
  mesh.position.set(
    brick.x + (brick.w || 1) / 2,
    brick.y * BRICK_LAYER_HEIGHT + (brick.h || 0.22) / 2 + yOffset,
    brick.z + (brick.d || 1) / 2,
  );
  applyRotation(mesh, brick);
  group.add(mesh);
  return mesh;
}

function addGrillePart(group, brick, yOffset, renderStyle) {
  const container = makeDecorContainer();
  const material = createSurfaceMaterial(brick.color, renderStyle);
  const lineCount = Math.max(3, Math.floor((brick.d || brick.w || 3)));
  const baseY = brick.y * BRICK_LAYER_HEIGHT + (brick.h || 0.18) / 2 + yOffset;

  for (let index = 0; index < lineCount; index += 1) {
    const z = brick.z + 0.35 + index * ((brick.d || 1) - 0.7) / Math.max(1, lineCount - 1);
    const slat = addShadow(new Mesh(
      createBrickBoxGeometry((brick.w || 1) - BRICK_GAP, brick.h || 0.18, 0.12, renderStyle, 0.025),
      material,
    ));
    slat.position.set(brick.x + (brick.w || 1) / 2, baseY, z);
    container.add(slat);
  }

  applyRotation(container, brick);
  group.add(container);
  return container;
}

function addDecorPart(group, brick, material, yOffset, renderStyle = RENDER_STYLE_CLASSIC) {
  const layerY = brick.y * BRICK_LAYER_HEIGHT;
  const centerX = brick.x + (brick.w || 1) / 2;
  const centerZ = brick.z + (brick.d || 1) / 2;
  const height = brick.h || BRICK_BODY_HEIGHT;
  const radius = brick.radius || Math.max(0.16, Math.min(brick.w || 1, brick.d || 1) * 0.28);
  let mesh;

  if (brick.shape === 'wheel') {
    return addWheelPart(group, brick, yOffset, renderStyle);
  }
  if (brick.shape === 'canopy') {
    return addCanopyPart(group, brick, yOffset, renderStyle);
  }
  if (brick.shape === 'glass') {
    return addGlassPart(group, brick, yOffset, renderStyle);
  }
  if (brick.shape === 'grille') {
    return addGrillePart(group, brick, yOffset, renderStyle);
  }

  if (brick.shape === 'petal' || brick.shape === 'leaf') {
    const geometry = new CylinderGeometry(radius * 0.34, radius * 0.48, height, 24);
    geometry.scale(brick.w || 1, 1, brick.d || 1);
    mesh = new Mesh(geometry, material);
    mesh.rotation.z = brick.shape === 'petal' ? -0.42 : -0.24;
    mesh.position.set(centerX, layerY + height / 2 + yOffset, centerZ);
  } else if (brick.shape === 'cone') {
    mesh = new Mesh(new ConeGeometry(radius, height, 18), material);
    mesh.position.set(centerX, layerY + height / 2 + yOffset, centerZ);
  } else if (brick.shape === 'barX') {
    mesh = new Mesh(new CylinderGeometry(radius, radius, brick.w || 1, 18), material);
    mesh.rotation.z = Math.PI / 2;
    mesh.position.set(centerX, layerY + height / 2 + yOffset, centerZ);
  } else if (brick.shape === 'barZ') {
    mesh = new Mesh(new CylinderGeometry(radius, radius, brick.d || 1, 18), material);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(centerX, layerY + height / 2 + yOffset, centerZ);
  } else if (brick.shape === 'barY') {
    mesh = new Mesh(new CylinderGeometry(radius, radius, brick.h || 1, 18), material);
    mesh.position.set(centerX, layerY + (brick.h || 1) / 2 + yOffset, centerZ);
  } else if (brick.shape === 'round') {
    mesh = new Mesh(new CylinderGeometry(radius, radius, height, 24), material);
    mesh.position.set(centerX, layerY + height / 2 + yOffset, centerZ);
  } else if (brick.shape === 'slope') {
    mesh = new Mesh(
      createBrickBoxGeometry((brick.w || 1) - BRICK_GAP, height, (brick.d || 1) - BRICK_GAP, renderStyle, 0.055),
      material,
    );
    mesh.position.set(centerX, layerY + height / 2 + yOffset, centerZ);
    mesh.rotation.z = -0.18;
  } else {
    mesh = new Mesh(
      createBrickBoxGeometry((brick.w || 1) - BRICK_GAP, height, (brick.d || 1) - BRICK_GAP, renderStyle, 0.055),
      material,
    );
    mesh.position.set(centerX, layerY + height / 2 + yOffset, centerZ);
  }

  applyRotation(mesh, brick);
  group.add(addShadow(mesh));
  return mesh;
}

function addRealisticBrick(group, brick, material, yOffset) {
  const bodyY = brick.y * BRICK_LAYER_HEIGHT + BRICK_BODY_HEIGHT / 2 + yOffset;
  const centerX = brick.x + brick.w / 2;
  const centerZ = brick.z + brick.d / 2;
  const partId = getDefaultPartId(brick);

  const body = addShadow(new Mesh(
    createBrickBoxGeometry(Math.max(0.2, brick.w - 0.02), BRICK_BODY_HEIGHT, Math.max(0.2, brick.d - 0.02), RENDER_STYLE_REALISTIC, 0.075),
    material,
  ));
  body.userData.partId = partId;
  body.userData.partAsset = getPartAssetMeta(partId);
  body.position.set(centerX, bodyY, centerZ);
  applyRotation(body, brick);
  group.add(body);

  addRealisticStuds(group, brick, material, yOffset);

  if (brick.shape === 'slope') {
    const slopeCap = addShadow(new Mesh(
      createBrickBoxGeometry(Math.max(0.2, brick.w - 0.06), 0.12, Math.max(0.2, brick.d - 0.12), RENDER_STYLE_REALISTIC, 0.045),
      material,
    ));
    slopeCap.position.set(centerX + brick.w * 0.06, bodyY + BRICK_BODY_HEIGHT * 0.32, centerZ);
    slopeCap.rotation.z = -0.2;
    applyRotation(slopeCap, brick);
    group.add(slopeCap);
  }

  if (brick.shape === 'tile') {
    addRealisticTileDetail(
      group,
      centerX,
      brick.y * BRICK_LAYER_HEIGHT + BRICK_BODY_HEIGHT + 0.03 + yOffset,
      centerZ,
      brick.w,
      brick.d,
      material,
    );
  }

  return body;
}

function addBrick(group, brick, { highlight = false, forExport = false, renderStyle = RENDER_STYLE_CLASSIC } = {}) {
  const yOffset = highlight ? 0.13 : 0;
  const material = createSurfaceMaterial(forExport ? '#d8dbd6' : brick.color, forExport ? RENDER_STYLE_CLASSIC : renderStyle);
  const partId = getDefaultPartId(brick);

  if (brick.shape && brick.shape !== 'brick') {
    const mesh = addDecorPart(group, brick, material, yOffset, renderStyle);
    mesh.userData.partId = partId;
    mesh.userData.partAsset = getPartAssetMeta(partId);
    if (highlight && !forExport) {
      if (mesh.geometry) {
        const outline = new LineSegments(
          new EdgesGeometry(mesh.geometry),
          new LineBasicMaterial({ color: '#f5cd2f', linewidth: 2 }),
        );
        outline.position.copy(mesh.position);
        outline.rotation.copy(mesh.rotation);
        group.add(outline);
      }
    }
    return;
  }

  if (renderStyle === RENDER_STYLE_REALISTIC && !forExport) {
    const body = addRealisticBrick(group, brick, material, yOffset);
    if (highlight) {
      const outline = new LineSegments(
        new EdgesGeometry(body.geometry),
        new LineBasicMaterial({ color: '#f5cd2f', linewidth: 2 }),
      );
      outline.position.copy(body.position);
      group.add(outline);
    }
    return;
  }

  const bodyY = brick.y * BRICK_LAYER_HEIGHT + BRICK_BODY_HEIGHT / 2 + yOffset;
  const centerX = brick.x + brick.w / 2;
  const centerZ = brick.z + brick.d / 2;
  const body = addShadow(new Mesh(
    new BoxGeometry(brick.w - BRICK_GAP, BRICK_BODY_HEIGHT, brick.d - BRICK_GAP),
    material,
  ));
  body.userData.partId = partId;
  body.userData.partAsset = getPartAssetMeta(partId);
  body.position.set(centerX, bodyY, centerZ);
  applyRotation(body, brick);
  group.add(body);

  for (let sx = 0; sx < brick.w; sx += 1) {
    for (let sz = 0; sz < brick.d; sz += 1) {
      const stud = addShadow(new Mesh(
        new CylinderGeometry(STUD_RADIUS, STUD_RADIUS, BRICK_STUD_HEIGHT, 18),
        material,
      ));
      stud.position.set(
        brick.x + sx + 0.5,
        brick.y * BRICK_LAYER_HEIGHT + BRICK_BODY_HEIGHT + BRICK_STUD_HEIGHT / 2 + yOffset,
        brick.z + sz + 0.5,
      );
      group.add(stud);
    }
  }

  if (highlight && !forExport) {
    const outline = new LineSegments(
      new EdgesGeometry(body.geometry),
      new LineBasicMaterial({ color: '#f5cd2f', linewidth: 2 }),
    );
    outline.position.copy(body.position);
    group.add(outline);
  }
}

function centerGroup(group) {
  let minX = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let minZ = Number.POSITIVE_INFINITY;
  let maxZ = Number.NEGATIVE_INFINITY;

  group.children.forEach((child) => {
    if (child.isDecorContainer) {
      const bounds = getObjectBounds(child);
      if (!bounds) return;
      minX = Math.min(minX, bounds.minX);
      maxX = Math.max(maxX, bounds.maxX);
      minZ = Math.min(minZ, bounds.minZ);
      maxZ = Math.max(maxZ, bounds.maxZ);
      return;
    }

    if (!child.isMesh) return;
    child.geometry.computeBoundingBox();
    const box = child.geometry.boundingBox.clone().translate(child.position);
    minX = Math.min(minX, box.min.x);
    maxX = Math.max(maxX, box.max.x);
    minZ = Math.min(minZ, box.min.z);
    maxZ = Math.max(maxZ, box.max.z);
  });

  if (Number.isFinite(minX)) {
    group.position.x = -(minX + maxX) / 2;
    group.position.z = -(minZ + maxZ) / 2;
  }
}

function getBlueprintBricks(blueprint, bricksOverride, colorMap = {}) {
  const bricks = bricksOverride || blueprint.bricks;
  return bricks.map((brick) => ({
    ...brick,
    color: colorMap[brick.color] || brick.color,
  }));
}

export function createBlueprintModel(blueprint, { stepMode, currentStep, colorMap, bricksOverride, renderStyle = RENDER_STYLE_CLASSIC }) {
  const group = new Group();
  const bricks = getBlueprintBricks(blueprint, bricksOverride, colorMap);
  const visibleBricks = stepMode
    ? bricks.filter((item) => item.step <= currentStep)
    : bricks;

  visibleBricks.forEach((brick) => {
    addBrick(group, brick, { highlight: stepMode && brick.step === currentStep, renderStyle });
  });
  centerGroup(group);
  group.userData.pixelCount = bricks.length;
  return group;
}

export function createPixelStlMesh(pixels, { baseHeight, studHeight }) {
  const geometries = [];
  const size = pixels.length;
  const half = size / 2;

  const base = new BoxGeometry(size + 0.2, baseHeight, size + 0.2);
  base.translate(0, baseHeight / 2, 0);
  geometries.push(base);

  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      const x = col - half + 0.5;
      const z = row - half + 0.5;
      const block = new BoxGeometry(LEGO_UNIT - BRICK_GAP, PIXEL_BLOCK_HEIGHT, LEGO_UNIT - BRICK_GAP);
      block.translate(x, baseHeight + PIXEL_BLOCK_HEIGHT / 2, z);
      geometries.push(block);

      const stud = new CylinderGeometry(STUD_RADIUS, STUD_RADIUS, studHeight, 18);
      stud.translate(x, baseHeight + PIXEL_BLOCK_HEIGHT + studHeight / 2, z);
      geometries.push(stud);
    }
  }

  const merged = mergeGeometries(geometries, false);
  geometries.forEach((geometry) => geometry.dispose());
  return new Mesh(merged, new MeshLambertMaterial());
}

export function createBlueprintStlMesh(blueprint, { bricksOverride } = {}) {
  const group = new Group();
  const bricks = getBlueprintBricks(blueprint, bricksOverride);
  bricks.forEach((brick) => addBrick(group, brick, { forExport: true, renderStyle: RENDER_STYLE_CLASSIC }));
  centerGroup(group);

  const geometries = [];
  group.updateMatrixWorld(true);
  group.traverse((item) => {
    if (!item.isMesh) return;
    const geometry = item.geometry.clone();
    geometry.applyMatrix4(item.matrixWorld);
    geometries.push(geometry);
  });
  const merged = mergeGeometries(geometries, false);
  geometries.forEach((geometry) => geometry.dispose());
  return new Mesh(merged, new MeshLambertMaterial());
}
