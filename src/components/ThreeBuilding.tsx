import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, RotateCw, ZoomIn, ZoomOut, Compass, Sun, Moon, Eye, Award } from 'lucide-react';

type ArchitecturalVariation = 'skyline' | 'villa' | 'commercial';
type LightPreset = 'twilight' | 'daylight' | 'cybergold';

export default function ThreeBuilding() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(true);
  
  // UI States
  const [variation, setVariation] = useState<ArchitecturalVariation>('skyline');
  const [lightPreset, setLightPreset] = useState<LightPreset>('twilight');
  const [autoRotate, setAutoRotate] = useState(true);
  const [interactionHint, setInteractionHint] = useState(true);

  // References to communicate with the active ThreeJS scene from react triggers
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);
  const lightsGroupRef = useRef<THREE.Group | null>(null);

  // Trigger camera adjustment
  const handleZoom = (amount: number) => {
    const camera = cameraRef.current;
    if (!camera) return;
    camera.position.z = Math.max(5, Math.min(20, camera.position.z + amount));
  };

  const handleReset = () => {
    const camera = cameraRef.current;
    const model = modelGroupRef.current;
    if (!camera || !model) return;
    camera.position.set(0, 5, 12);
    camera.lookAt(0, 1.5, 0);
    model.rotation.set(0, 0, 0);
    setAutoRotate(true);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Dimensions
    let width = container.clientWidth;
    let height = container.clientHeight || 450;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 5, 12);
    camera.lookAt(0, 1.5, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Group to hold all procedurally loaded assets
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    // Group to manage dynamic lighting states easily
    const lightsGroup = new THREE.Group();
    scene.add(lightsGroup);
    lightsGroupRef.current = lightsGroup;

    // Tracking for clean garbage collection
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeom = <T extends THREE.BufferGeometry>(geom: T): T => {
      geometries.push(geom);
      return geom;
    };

    const trackMat = <T extends THREE.Material>(mat: T): T => {
      materials.push(mat);
      return mat;
    };

    // --- SHARED MATERIAL DEFINTIONS ---
    const goldMaterial = trackMat(new THREE.MeshStandardMaterial({
      color: 0xD4AF37, // Brand rich gold
      metalness: 0.9,
      roughness: 0.15,
      emissive: 0x4a3d13,
    }));

    const glassMaterial = trackMat(new THREE.MeshPhysicalMaterial({
      color: 0x162E5C, // Brand premium blue glass
      transparent: true,
      opacity: 0.65,
      roughness: 0.1,
      metalness: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transmission: 0.45,
      ior: 1.5,
    }));

    const wireframeMaterial = trackMat(new THREE.LineBasicMaterial({
      color: 0xD4AF37,
      transparent: true,
      opacity: 0.75,
    }));

    const plasterMaterial = trackMat(new THREE.MeshStandardMaterial({
      color: 0xFAFAFA, // Prestigious off-white
      roughness: 0.35,
      metalness: 0.1,
    }));

    const darkMaterial = trackMat(new THREE.MeshStandardMaterial({
      color: 0x0F172A, // Premium deep slate
      roughness: 0.2,
      metalness: 0.8,
    }));

    const poolWaterMaterial = trackMat(new THREE.MeshStandardMaterial({
      color: 0x0ea5e9, // Bright translucent skyblue
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.7,
    }));

    const woodMaterial = trackMat(new THREE.MeshStandardMaterial({
      color: 0x78350F, // Warm teak wood
      roughness: 0.6,
    }));

    const leafMaterial = trackMat(new THREE.MeshStandardMaterial({
      color: 0x15803D, // Lush forest green foliage
      roughness: 0.8,
    }));

    // --- LIGHTING ENGINE PRESET BUILDER ---
    const buildLighting = () => {
      // Clear previous lights
      while (lightsGroup.children.length > 0) {
        const obj = lightsGroup.children[0];
        lightsGroup.remove(obj);
      }

      const ambient = new THREE.AmbientLight(0xffffff, 0.4);
      lightsGroup.add(ambient);

      if (lightPreset === 'twilight') {
        // Sunset Golden Hour
        const sun = new THREE.DirectionalLight(0xD4AF37, 2.5); // Rich Amber
        sun.position.set(6, 8, 4);
        lightsGroup.add(sun);

        const fillCool = new THREE.DirectionalLight(0x4f46e5, 1.2); // Soft dusk purple/blue fill
        fillCool.position.set(-6, 3, -4);
        lightsGroup.add(fillCool);

        const coreSpot = new THREE.PointLight(0xff7733, 2.0, 15); // Pulsing sunset amber spot
        coreSpot.position.set(0, 2.5, 0);
        lightsGroup.add(coreSpot);

      } else if (lightPreset === 'daylight') {
        // High-altitude crisp alpine sun
        const sun = new THREE.DirectionalLight(0xffffff, 3.0);
        sun.position.set(5, 12, 5);
        lightsGroup.add(sun);

        const rimGold = new THREE.DirectionalLight(0xD4AF37, 1.5);
        rimGold.position.set(-5, 4, -5);
        lightsGroup.add(rimGold);

        const softPoint = new THREE.PointLight(0xffffff, 1.0, 10);
        softPoint.position.set(0, 3, 0);
        lightsGroup.add(softPoint);

      } else {
        // Cyber Gold Mode: Pitch dark with intense golden lasers & sapphire sparks
        const darkAmbient = new THREE.AmbientLight(0x162E5C, 0.1);
        lightsGroup.add(darkAmbient);

        const neonLaser = new THREE.DirectionalLight(0xD4AF37, 3.5);
        neonLaser.position.set(4, 6, 2);
        lightsGroup.add(neonLaser);

        const sapphireLaser = new THREE.DirectionalLight(0x0284c7, 2.5);
        sapphireLaser.position.set(-4, 2, -2);
        lightsGroup.add(sapphireLaser);

        const centerBeacon = new THREE.PointLight(0xD4AF37, 4.0, 12);
        centerBeacon.position.set(0, 4, 0);
        lightsGroup.add(centerBeacon);
      }
    };

    // --- PROCEDURAL ARCHITECTURE VARIATION LOADER ---
    let ring1: THREE.Mesh | null = null;
    let ring2: THREE.Mesh | null = null;

    const buildArchitecture = () => {
      // Clear previous elements
      while (modelGroup.children.length > 0) {
        modelGroup.remove(modelGroup.children[0]);
      }

      // 1. Base Plate Grid
      const gridHelper = new THREE.GridHelper(11, 22, 0xD4AF37, 0x162E5C);
      gridHelper.position.y = -0.5;
      if (Array.isArray(gridHelper.material)) {
        gridHelper.material.forEach((m) => {
          m.transparent = true;
          m.opacity = 0.22;
        });
      } else {
        gridHelper.material.transparent = true;
        gridHelper.material.opacity = 0.22;
      }
      modelGroup.add(gridHelper);

      if (variation === 'skyline') {
        // VARIATION 1: MODERN SKYSCRAPER SKYLINE
        const createSkyscraper = (w: number, h: number, d: number, px: number, pz: number, rotY = 0) => {
          const block = new THREE.Group();

          const bGeom = trackGeom(new THREE.BoxGeometry(w, h, d));
          const mesh = new THREE.Mesh(bGeom, glassMaterial);
          block.add(mesh);

          // Add glowing edges
          const edges = trackGeom(new THREE.EdgesGeometry(bGeom));
          const line = new THREE.LineSegments(edges, wireframeMaterial);
          block.add(line);

          // Add golden corner pillars
          const pillarGeom = trackGeom(new THREE.BoxGeometry(0.05, h, 0.05));
          const cornerOffsets = [
            [-w / 2, -d / 2],
            [-w / 2, d / 2],
            [w / 2, -d / 2],
            [w / 2, d / 2],
          ];
          cornerOffsets.forEach(([ox, oz]) => {
            const pillar = new THREE.Mesh(pillarGeom, goldMaterial);
            pillar.position.set(ox, 0, oz);
            block.add(pillar);
          });

          // Horizontal floor bands
          const floors = Math.floor(h * 3);
          for (let f = 0; f < floors; f++) {
            const bandGeom = trackGeom(new THREE.BoxGeometry(w + 0.02, 0.02, d + 0.02));
            const band = new THREE.Mesh(bandGeom, goldMaterial);
            band.position.y = -h / 2 + (f / floors) * h + 0.1;
            block.add(band);
          }

          // Spire
          if (h > 2.5) {
            const spireGeom = trackGeom(new THREE.ConeGeometry(0.1, 1.0, 4));
            const spire = new THREE.Mesh(spireGeom, goldMaterial);
            spire.position.y = h / 2 + 0.5;
            block.add(spire);

            const starGeom = trackGeom(new THREE.SphereGeometry(0.04, 6, 6));
            const star = new THREE.Mesh(starGeom, new THREE.MeshBasicMaterial({ color: 0xffffff }));
            star.position.y = h / 2 + 1.05;
            block.add(star);
          }

          block.position.set(px, h / 2 - 0.5, pz);
          block.rotation.y = rotY;
          return block;
        };

        const mainTower = createSkyscraper(1.4, 4.4, 1.4, 0, 0, Math.PI / 4);
        modelGroup.add(mainTower);

        const leftTower = createSkyscraper(1.0, 3.2, 1.0, -1.8, -0.6, -Math.PI / 8);
        modelGroup.add(leftTower);

        const rightTower = createSkyscraper(1.1, 2.6, 1.1, 1.8, 0.6, Math.PI / 6);
        modelGroup.add(rightTower);

        // Ambient hovering glowing rings around main tower
        const ringGeom = trackGeom(new THREE.RingGeometry(1.5, 1.55, 32));
        const ringMat = trackMat(new THREE.MeshBasicMaterial({
          color: 0xD4AF37,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.65,
        }));

        ring1 = new THREE.Mesh(ringGeom, ringMat);
        ring1.rotation.x = Math.PI / 2;
        ring1.position.y = 1.2;
        modelGroup.add(ring1);

        ring2 = new THREE.Mesh(ringGeom, ringMat);
        ring2.rotation.x = Math.PI / 2;
        ring2.position.y = 2.8;
        ring2.scale.set(0.8, 0.8, 1);
        modelGroup.add(ring2);

      } else if (variation === 'villa') {
        // VARIATION 2: LUXURY WATERFRONT VILLA
        const villaBaseGeom = trackGeom(new THREE.BoxGeometry(4.5, 0.1, 4.5));
        const vBase = new THREE.Mesh(villaBaseGeom, darkMaterial);
        vBase.position.y = -0.45;
        modelGroup.add(vBase);

        // Swimming pool
        const poolGeom = trackGeom(new THREE.BoxGeometry(2.0, 0.15, 1.6));
        const pool = new THREE.Mesh(poolGeom, poolWaterMaterial);
        pool.position.set(1.0, -0.35, 1.0);
        modelGroup.add(pool);

        // Gold border for the pool
        const poolRimGeom = trackGeom(new THREE.BoxGeometry(2.1, 0.05, 0.05));
        const pRim = new THREE.Mesh(poolRimGeom, goldMaterial);
        pRim.position.set(1.0, -0.3, 1.82);
        modelGroup.add(pRim);

        // Level 1 Plaster Block
        const v1Geom = trackGeom(new THREE.BoxGeometry(2.2, 0.9, 1.8));
        const v1 = new THREE.Mesh(v1Geom, plasterMaterial);
        v1.position.set(-0.8, 0.0, -0.4);
        modelGroup.add(v1);

        // Glass balcony front facade
        const glassBalconyGeom = trackGeom(new THREE.BoxGeometry(1.6, 0.6, 1.4));
        const v2Glass = new THREE.Mesh(glassBalconyGeom, glassMaterial);
        v2Glass.position.set(-0.4, 0.75, -0.2);
        modelGroup.add(v2Glass);

        // Level 2 cantilever plaster block roof canopy
        const v2Geom = trackGeom(new THREE.BoxGeometry(2.0, 0.12, 1.8));
        const v2 = new THREE.Mesh(v2Geom, plasterMaterial);
        v2.position.set(-0.4, 1.1, -0.2);
        modelGroup.add(v2);

        // Gold supporting luxury structural columns
        const colGeom = trackGeom(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 8));
        const pt1 = new THREE.Mesh(colGeom, goldMaterial);
        pt1.position.set(0.5, 0.3, 0.5);
        modelGroup.add(pt1);

        const pt2 = new THREE.Mesh(colGeom, goldMaterial);
        pt2.position.set(-1.8, 0.3, 0.4);
        modelGroup.add(pt2);

        // Teak wood patio deck
        const patioGeom = trackGeom(new THREE.BoxGeometry(1.2, 0.05, 1.2));
        const patio = new THREE.Mesh(patioGeom, woodMaterial);
        patio.position.set(1.4, -0.38, -0.6);
        modelGroup.add(patio);

        // Miniature tropical palm trees
        const palmGeom = trackGeom(new THREE.CylinderGeometry(0.03, 0.04, 1.2, 8));
        const palmLeaves = trackGeom(new THREE.SphereGeometry(0.24, 8, 8));

        const makePalm = (x: number, z: number, skewZ: number) => {
          const palmGroup = new THREE.Group();
          const trunk = new THREE.Mesh(palmGeom, woodMaterial);
          trunk.position.y = 0.6;
          trunk.rotation.z = skewZ;
          palmGroup.add(trunk);

          const fronds = new THREE.Mesh(palmLeaves, leafMaterial);
          fronds.position.set(skewZ * -0.6, 1.15, 0);
          fronds.scale.set(1.6, 0.3, 1.6);
          palmGroup.add(fronds);

          palmGroup.position.set(x, -0.4, z);
          modelGroup.add(palmGroup);
        };

        makePalm(-1.8, 1.6, -0.15);
        makePalm(2.0, -1.6, 0.1);

      } else {
        // VARIATION 3: COMMERCIAL CORP PLAZA
        const baseGeom = trackGeom(new THREE.BoxGeometry(4.4, 0.1, 4.4));
        const plazaBase = new THREE.Mesh(baseGeom, darkMaterial);
        plazaBase.position.y = -0.45;
        modelGroup.add(plazaBase);

        // Modern tiered stacked corporate bento boxes with offset angles
        const tier1Geom = trackGeom(new THREE.BoxGeometry(2.4, 1.0, 2.4));
        const tier1 = new THREE.Mesh(tier1Geom, glassMaterial);
        tier1.position.set(0, 0.05, 0);
        modelGroup.add(tier1);

        const tier2Geom = trackGeom(new THREE.BoxGeometry(2.0, 0.9, 2.0));
        const tier2 = new THREE.Mesh(tier2Geom, glassMaterial);
        tier2.position.set(0, 1.0, 0);
        tier2.rotation.y = Math.PI / 12; // sleek twisted floor
        modelGroup.add(tier2);

        const tier3Geom = trackGeom(new THREE.BoxGeometry(1.5, 0.8, 1.5));
        const tier3 = new THREE.Mesh(tier3Geom, glassMaterial);
        tier3.position.set(0, 1.85, 0);
        tier3.rotation.y = -Math.PI / 12;
        modelGroup.add(tier3);

        // Huge golden atrium arch in front
        const archGeom = trackGeom(new THREE.TorusGeometry(1.6, 0.06, 8, 24, Math.PI));
        const arch = new THREE.Mesh(archGeom, goldMaterial);
        arch.position.set(0, -0.4, 1.22);
        modelGroup.add(arch);

        // Ground columns around the entrance plaza
        const cGeom = trackGeom(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 8));
        const colPos = [
          [-1.3, 1.3],
          [1.3, 1.3],
          [-1.3, -1.3],
          [1.3, -1.3],
        ];
        colPos.forEach(([cx, cz]) => {
          const col = new THREE.Mesh(cGeom, goldMaterial);
          col.position.set(cx, 0.05, cz);
          modelGroup.add(col);
        });

        // Helipad on top tier roof
        const heliGeom = trackGeom(new THREE.CylinderGeometry(0.5, 0.5, 0.04, 16));
        const heli = new THREE.Mesh(heliGeom, plasterMaterial);
        heli.position.set(0, 2.27, 0);
        modelGroup.add(heli);

        // Glowing letter H on the helipad
        const hGeom = trackGeom(new THREE.BoxGeometry(0.2, 0.01, 0.35));
        const hLetter = new THREE.Mesh(hGeom, goldMaterial);
        hLetter.position.set(0, 2.3, 0);
        modelGroup.add(hLetter);
      }
    };

    // Construct everything initially
    buildArchitecture();
    buildLighting();

    setLoading(false);

    // --- MOUSE ORBIT INTERACTIVE CONTROLS (DRAG-TO-ROTATE) ---
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      setAutoRotate(false);
      setInteractionHint(false);
      previousMousePosition = {
        x: e.clientX,
        y: e.clientY
      };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging || !modelGroup) return;

      const deltaMove = {
        x: e.clientX - previousMousePosition.x,
        y: e.clientY - previousMousePosition.y
      };

      // Turn model group based on cursor drag vector
      modelGroup.rotation.y += deltaMove.x * 0.012;
      modelGroup.rotation.x += deltaMove.y * 0.008;

      // Restrict polar angles so camera cannot wrap upside down
      modelGroup.rotation.x = Math.max(-0.4, Math.min(0.6, modelGroup.rotation.x));

      previousMousePosition = {
        x: e.clientX,
        y: e.clientY
      };
    };

    const handlePointerUpOrCancel = () => {
      isDragging = false;
    };

    const canvasElement = renderer.domElement;
    canvasElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUpOrCancel);
    window.addEventListener('pointercancel', handlePointerUpOrCancel);

    // --- ANIMATION LOOP ---
    let clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Rotation updates
      if (autoRotate && !isDragging) {
        modelGroup.rotation.y = elapsed * 0.12;
        // Float very slowly up and down
        modelGroup.position.y = Math.sin(elapsed * 1.0) * 0.04;
      }

      // Rotate skyline hovering rings if loaded
      if (variation === 'skyline' && ring1 && ring2) {
        ring1.position.y = 1.1 + Math.sin(elapsed * 1.5) * 0.12;
        ring1.rotation.z = elapsed * 0.25;

        ring2.position.y = 2.7 + Math.sin(elapsed * 1.5 + Math.PI) * 0.12;
        ring2.rotation.z = -elapsed * 0.15;
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // --- RESIZE HANDLER ---
    const resizeHandler = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight || 450;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(() => {
      resizeHandler();
    });
    resizeObserver.observe(container);

    // --- CLEANUP ON UNMOUNT OR STATE REBUILDS ---
    return () => {
      canvasElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUpOrCancel);
      window.removeEventListener('pointercancel', handlePointerUpOrCancel);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      // Clean up WebGL Geometries and Materials
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      scene.clear();
      renderer.dispose();
    };
  }, [variation, lightPreset, autoRotate]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between select-none">
      
      {/* 1. Dynamic Live Loading Ring */}
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-brand-blue-dark">
          <div className="w-12 h-12 border-4 border-brand-gold/30 border-t-brand-gold rounded-full animate-spin mb-4" />
          <span className="font-sans text-[11px] text-brand-gold uppercase tracking-[0.2em] font-semibold">
            Configuring Architectural Space...
          </span>
        </div>
      )}

      {/* 2. Drag-To-Orbit Interactive Assistive Glow */}
      {interactionHint && !loading && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 pointer-events-none z-10 animate-bounce text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-blue-dark/95 border border-brand-gold/40 font-sans text-[10px] text-brand-gold uppercase tracking-widest font-bold shadow-lg shadow-brand-gold/10">
            <Compass className="w-3.5 h-3.5 animate-spin" />
            Drag on Canvas to Rotate
          </span>
        </div>
      )}

      {/* 3. Realtime Architectural Choice Tabs (Overlaid Top) */}
      <div className="absolute top-3 left-3 right-3 z-20 flex flex-col sm:flex-row gap-2 items-center justify-between bg-brand-blue-dark/85 backdrop-blur-md p-2 rounded-2xl border border-brand-gold/15">
        
        {/* Style Variations Selector */}
        <div className="flex gap-1 bg-slate-900/80 p-1 rounded-xl w-full sm:w-auto">
          {(['skyline', 'villa', 'commercial'] as ArchitecturalVariation[]).map((type) => (
            <button
              key={type}
              onClick={() => {
                setVariation(type);
                setInteractionHint(false);
              }}
              className={`flex-1 sm:flex-none px-3 py-2 rounded-lg font-sans text-[9px] sm:text-[10px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                variation === type
                  ? 'bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-blue-dark shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {type === 'skyline' ? 'Modern Skyline' : type === 'villa' ? 'Waterfront Villa' : 'Corp Plaza'}
            </button>
          ))}
        </div>

        {/* Lighting atmosphere toggler */}
        <div className="flex gap-1.5 bg-slate-900/60 p-1 rounded-xl">
          {(['twilight', 'daylight', 'cybergold'] as LightPreset[]).map((preset) => (
            <button
              key={preset}
              onClick={() => setLightPreset(preset)}
              className={`p-1.5 rounded-lg transition-all duration-300 cursor-pointer text-[10px] uppercase font-mono tracking-widest px-2.5 flex items-center gap-1 ${
                lightPreset === preset
                  ? 'bg-brand-gold/20 border border-brand-gold text-brand-gold font-bold'
                  : 'text-gray-400 hover:text-white border border-transparent'
              }`}
              title={`Switch to ${preset} light setting`}
            >
              {preset === 'twilight' && <Moon className="w-3 h-3 text-amber-500" />}
              {preset === 'daylight' && <Sun className="w-3 h-3 text-yellow-400" />}
              {preset === 'cybergold' && <Award className="w-3 h-3 text-brand-gold animate-pulse" />}
              <span className="hidden xs:inline text-[9px]">{preset}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. Core WebGL Canvas Wrapper */}
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none z-10 pt-16"
        id="three-building-canvas"
      />

      {/* 5. Camera Control Actions Box (Floating Bottom overlay) */}
      <div className="absolute bottom-16 right-3 z-20 flex flex-col gap-1.5 bg-brand-blue-dark/85 backdrop-blur-md p-1.5 rounded-xl border border-brand-gold/15">
        <button
          onClick={() => handleZoom(-1.5)}
          className="p-2 rounded-lg bg-slate-900/90 border border-brand-gold/10 text-brand-gold hover:bg-brand-gold hover:text-brand-blue-dark transition-all duration-300 cursor-pointer flex items-center justify-center"
          title="Zoom In Camera"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        <button
          onClick={() => handleZoom(1.5)}
          className="p-2 rounded-lg bg-slate-900/90 border border-brand-gold/10 text-brand-gold hover:bg-brand-gold hover:text-brand-blue-dark transition-all duration-300 cursor-pointer flex items-center justify-center"
          title="Zoom Out Camera"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`p-2 rounded-lg border transition-all duration-300 cursor-pointer flex items-center justify-center ${
            autoRotate
              ? 'bg-brand-gold/20 border-brand-gold text-brand-gold'
              : 'bg-slate-900/90 border-brand-gold/10 text-brand-gold/70 hover:bg-brand-gold hover:text-brand-blue-dark'
          }`}
          title={autoRotate ? "Pause Auto-Rotation" : "Enable Auto-Rotation"}
        >
          <RotateCw className={`w-4 h-4 ${autoRotate ? 'animate-spin [animation-duration:8s]' : ''}`} />
        </button>

        <button
          onClick={handleReset}
          className="p-1 px-1.5 rounded-md bg-slate-950 text-white hover:text-brand-gold transition-colors text-[8px] font-mono font-bold uppercase tracking-widest cursor-pointer"
          title="Reset Camera Orientation"
        >
          Reset
        </button>
      </div>

      {/* 6. Model description block */}
      <div className="absolute bottom-3 left-3 z-20 bg-brand-blue-dark/90 border border-brand-gold/20 backdrop-blur-md p-2.5 rounded-xl max-w-[210px] hidden xs:block text-left pointer-events-none">
        <p className="font-serif text-[11px] text-white font-bold leading-normal uppercase flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" />
          {variation === 'skyline' ? 'SKYLINE MODEL' : variation === 'villa' ? 'LUXURY VILLA Blueprint' : 'CORPORATE PLAZA'}
        </p>
        <p className="font-sans text-[8px] text-gray-400 mt-1 leading-normal uppercase">
          {variation === 'skyline'
            ? 'Proc-rendered towering penthouses with gold structural spires.'
            : variation === 'villa'
            ? 'Waterfront estate, integrated transparent pool & wood decks.'
            : 'Multi-tiered offset cantilever layout with helicopter landing pad.'}
        </p>
      </div>

    </div>
  );
}
