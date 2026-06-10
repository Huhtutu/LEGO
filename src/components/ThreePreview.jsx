import React, { useCallback, useEffect, useRef } from 'react';
import {
  Box3,
  Color,
  DirectionalLight,
  HemisphereLight,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { createBlueprintModel, createPixelLegoModel } from '../utils/modelFactory.js';

function disposeObject(object) {
  object.traverse((item) => {
    if (item.geometry) item.geometry.dispose();
    if (item.material) {
      if (Array.isArray(item.material)) item.material.forEach((material) => material.dispose?.());
      else item.material.dispose?.();
    }
  });
}

export default function ThreePreview({
  mode,
  pixels,
  blueprint,
  pixelSettings,
  stepMode,
  currentStep,
  colorMap,
  bricksOverride,
  resetSignal,
  renderStyle,
}) {
  const hostRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const modelRef = useRef(null);

  const frameModel = useCallback((model) => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls || !model) return;

    const box = new Box3().setFromObject(model);
    const center = box.getCenter(new Vector3());
    const sphere = box.getBoundingSphere({ center: new Vector3(), radius: 1 });
    const distance = Math.max(12, sphere.radius * 1.95);

    controls.target.copy(center);
    camera.position.set(center.x + distance, center.y + distance * 0.9, center.z + distance);
    camera.near = 0.1;
    camera.far = distance * 10;
    camera.updateProjectionMatrix();
    controls.update();
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const scene = new Scene();
    scene.background = new Color('#eef2f7');
    const camera = new PerspectiveCamera(38, 1, 0.1, 1000);
    const renderer = new WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    host.appendChild(renderer.domElement);

    const hemi = new HemisphereLight('#ffffff', '#7a8798', 2.6);
    scene.add(hemi);
    const key = new DirectionalLight('#ffffff', 2.2);
    key.position.set(18, 24, 12);
    key.castShadow = true;
    scene.add(key);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 6;
    controls.maxDistance = 180;

    rendererRef.current = renderer;
    sceneRef.current = scene;
    cameraRef.current = camera;
    controlsRef.current = controls;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / Math.max(rect.height, 1);
      camera.updateProjectionMatrix();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    let animationId = 0;
    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      controls.dispose();
      if (modelRef.current) disposeObject(modelRef.current);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    if (modelRef.current) {
      scene.remove(modelRef.current);
      disposeObject(modelRef.current);
      modelRef.current = null;
    }

    let model = null;
    if (mode === 'pixel' && pixels) {
      model = createPixelLegoModel(pixels, { ...pixelSettings, renderStyle });
    }
    if (mode === 'blueprint' && blueprint) {
      model = createBlueprintModel(blueprint, { stepMode, currentStep, colorMap, bricksOverride, renderStyle });
    }

    if (!model) return;
    modelRef.current = model;
    scene.add(model);
    frameModel(model);
  }, [mode, pixels, blueprint, pixelSettings, stepMode, currentStep, colorMap, bricksOverride, renderStyle, frameModel]);

  useEffect(() => {
    if (modelRef.current) frameModel(modelRef.current);
  }, [resetSignal, frameModel]);

  return <div ref={hostRef} className="preview-canvas" aria-label="3D 乐高模型预览" />;
}
