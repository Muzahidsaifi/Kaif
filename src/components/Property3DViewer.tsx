import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, RotateCw, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

interface Property3DViewerProps {
  propertyId: string;
  title: string;
}

export default function Property3DViewer({ propertyId, title }: Property3DViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [interactionHint, setInteractionHint] = useState(true);

  // References to allow external button interaction
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth;
    let height = container.clientHeight || 224;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 4.5, 7.5);
    camera.lookAt(0, 0.8, 0);
    cameraRef.current = camera;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // 4. Group to hold the current model
    const modelGroup = new THREE.Group();
    modelGroup.position.y = -0.2; // center vertically
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    // --- MATERIALS COLLECTION FOR CLEANUP ---
    const materials: THREE.Material[] = [];
    const geometries: THREE.BufferGeometry[] = [];

    const trackMaterial = <T extends THREE.Material>(mat: T): T => {
      materials.push(mat);
      return mat;
    };

    const trackGeometry = <T extends THREE.BufferGeometry>(geom: T): T => {
      geometries.push(geom);
      return geom;
    };

    // Shared Premium Materials
    const goldMat = trackMaterial(new THREE.MeshStandardMaterial({
      color: 0xD4AF37, // Brand rich gold
      metalness: 0.85,
      roughness: 0.15,
      emissive: 0x3d300d,
    }));

    const glassMat = trackMaterial(new THREE.MeshPhysicalMaterial({
      color: 0x162E5C, // Dark blue brand glass
      transparent: true,
      opacity: 0.65,
      roughness: 0.05,
      metalness: 0.9,
      transmission: 0.5,
      clearcoat: 1.0,
    }));

    const plasterMat = trackMaterial(new THREE.MeshStandardMaterial({
      color: 0xFAFAFA, // Crisp luxury off-white
      roughness: 0.4,
      metalness: 0.1,
    }));

    const darkTrimMat = trackMaterial(new THREE.MeshStandardMaterial({
      color: 0x0F172A, // Deep slate blue/black
      roughness: 0.2,
      metalness: 0.8,
    }));

    const waterMat = trackMaterial(new THREE.MeshStandardMaterial({
      color: 0x0E7490, // Teal glowing river/pool
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.75,
    }));

    const grassMat = trackMaterial(new THREE.MeshStandardMaterial({
      color: 0x1B352C, // Deep forest green
      roughness: 0.8,
      metalness: 0.1,
    }));

    const woodMat = trackMaterial(new THREE.MeshStandardMaterial({
      color: 0x78350F, // Deep amber wood
      roughness: 0.6,
      metalness: 0.1,
    }));

    const leafMat = trackMaterial(new THREE.MeshStandardMaterial({
      color: 0x15803D, // Bright green foliage
      roughness: 0.7,
      metalness: 0.1,
    }));

    // --- PROCEDURAL GENERATION BY PROPERTY ---
    if (propertyId === 'prop-1') {
      // "THE GANGES VIEW ESTATES"
      // Split ground: grass and river
      const groundGeom = trackGeometry(new THREE.BoxGeometry(4.2, 0.1, 4.2));
      const ground = new THREE.Mesh(groundGeom, grassMat);
      ground.position.y = -0.05;
      modelGroup.add(ground);

      // Ganga river segment cutting through
      const riverGeom = trackGeometry(new THREE.BoxGeometry(1.4, 0.12, 4.22));
      const river = new THREE.Mesh(riverGeom, waterMat);
      river.position.set(1.4, -0.04, 0);
      modelGroup.add(river);

      // Wood deck / boat dock on the river side
      const dockGeom = trackGeometry(new THREE.BoxGeometry(0.8, 0.05, 1.2));
      const dock = new THREE.Mesh(dockGeom, woodMat);
      dock.position.set(0.6, 0.04, 0.5);
      modelGroup.add(dock);

      // Dock golden safety pillars
      const dpGeom = trackGeometry(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 8));
      for (let i = -0.5; i <= 0.5; i += 1.0) {
        const dp = new THREE.Mesh(dpGeom, goldMat);
        dp.position.set(0.25, 0.15, 0.5 + i * 0.4);
        modelGroup.add(dp);
      }

      // Luxury multi-story mansion (White structures + Glass + Gold frame)
      // Level 1
      const l1Geom = trackGeometry(new THREE.BoxGeometry(1.8, 0.8, 1.8));
      const l1 = new THREE.Mesh(l1Geom, plasterMat);
      l1.position.set(-0.6, 0.4, -0.4);
      l1.castShadow = true;
      l1.receiveShadow = true;
      modelGroup.add(l1);

      // Level 2 (Cantilevered over towards the river side)
      const l2Geom = trackGeometry(new THREE.BoxGeometry(1.6, 0.7, 1.4));
      const l2 = new THREE.Mesh(l2Geom, plasterMat);
      l2.position.set(-0.3, 1.15, -0.4);
      l2.castShadow = true;
      modelGroup.add(l2);

      // Grand riverfront glass facade
      const facadeGeom = trackGeometry(new THREE.BoxGeometry(0.05, 1.4, 1.5));
      const facade = new THREE.Mesh(facadeGeom, glassMat);
      facade.position.set(0.22, 0.75, -0.3);
      modelGroup.add(facade);

      // Gold frame for the glass facade
      const frameGeom = trackGeometry(new THREE.BoxGeometry(0.07, 1.45, 0.05));
      for (let i = -0.75; i <= 0.75; i += 1.5) {
        const fPillar = new THREE.Mesh(frameGeom, goldMat);
        fPillar.position.set(0.23, 0.75, -0.3 + i);
        modelGroup.add(fPillar);
      }

      // Conifer Pine trees on the green side
      const trunkGeom = trackGeometry(new THREE.CylinderGeometry(0.04, 0.04, 0.6, 8));
      const foliageGeom = trackGeometry(new THREE.ConeGeometry(0.25, 0.8, 8));

      const treePositions = [
        [-1.6, -1.2],
        [-1.7, 1.1],
        [-0.5, 1.5],
      ];

      treePositions.forEach(([tx, tz], idx) => {
        const tree = new THREE.Group();
        
        const trunk = new THREE.Mesh(trunkGeom, woodMat);
        trunk.position.y = 0.3;
        tree.add(trunk);

        const foliage = new THREE.Mesh(foliageGeom, leafMat);
        foliage.position.y = 0.8;
        tree.add(foliage);

        const foliage2 = new THREE.Mesh(foliageGeom, leafMat);
        foliage2.position.y = 1.2;
        foliage2.scale.set(0.75, 0.75, 0.75);
        tree.add(foliage2);

        tree.position.set(tx, 0, tz);
        modelGroup.add(tree);
      });

    } else if (propertyId === 'prop-2') {
      // "KAIF ROYAL MANOR"
      // Solid dark majestic base with golden borders
      const groundGeom = trackGeometry(new THREE.BoxGeometry(4.2, 0.1, 4.2));
      const ground = new THREE.Mesh(groundGeom, darkTrimMat);
      ground.position.y = -0.05;
      modelGroup.add(ground);

      // Golden geometric frame on the base plate
      const borderGeom = trackGeometry(new THREE.BoxGeometry(4.3, 0.04, 0.06));
      const border1 = new THREE.Mesh(borderGeom, goldMat);
      border1.position.set(0, 0.01, 2.1);
      modelGroup.add(border1);
      const border2 = new THREE.Mesh(borderGeom, goldMat);
      border2.position.set(0, 0.01, -2.1);
      modelGroup.add(border2);

      // Grand swimming pool in the front yard
      const poolGeom = trackGeometry(new THREE.BoxGeometry(1.8, 0.08, 1.4));
      const pool = new THREE.Mesh(poolGeom, waterMat);
      pool.position.set(0, 0.01, 1.0);
      modelGroup.add(pool);

      // Pool golden perimeter border
      const poolBorderGeom = trackGeometry(new THREE.BoxGeometry(1.9, 0.03, 0.05));
      const pBorder = new THREE.Mesh(poolBorderGeom, goldMat);
      pBorder.position.set(0, 0.03, 1.72);
      modelGroup.add(pBorder);

      // Classical majestic pillars mansion (Royal Manor style)
      // Main structure block
      const houseGeom = trackGeometry(new THREE.BoxGeometry(2.6, 1.2, 1.6));
      const house = new THREE.Mesh(houseGeom, plasterMat);
      house.position.set(0, 0.6, -0.6);
      house.castShadow = true;
      house.receiveShadow = true;
      modelGroup.add(house);

      // Grand triangular pediment pitched roof (Gold + White)
      const roofGeom = trackGeometry(new THREE.ConeGeometry(1.6, 0.6, 4));
      const roof = new THREE.Mesh(roofGeom, darkTrimMat);
      roof.position.set(0, 1.5, -0.6);
      roof.rotation.y = Math.PI / 4;
      modelGroup.add(roof);

      // Elegant gold rim around the roof
      const rimGeom = trackGeometry(new THREE.BoxGeometry(2.7, 0.08, 1.7));
      const rim = new THREE.Mesh(rimGeom, goldMat);
      rim.position.set(0, 1.2, -0.6);
      modelGroup.add(rim);

      // Front columns (4 classical pillars)
      const pillarGeom = trackGeometry(new THREE.CylinderGeometry(0.04, 0.04, 1.1, 8));
      const pillarPositions = [-1.1, -0.4, 0.4, 1.1];
      pillarPositions.forEach((px) => {
        const pillar = new THREE.Mesh(pillarGeom, goldMat);
        pillar.position.set(px, 0.55, 0.25);
        modelGroup.add(pillar);
      });

      // Front portico balcony floor
      const porticoGeom = trackGeometry(new THREE.BoxGeometry(2.5, 0.05, 0.4));
      const portico = new THREE.Mesh(porticoGeom, darkTrimMat);
      portico.position.set(0, 1.1, 0.25);
      modelGroup.add(portico);

      // Beautiful gold double entrance doors
      const doorGeom = trackGeometry(new THREE.BoxGeometry(0.5, 0.7, 0.04));
      const door = new THREE.Mesh(doorGeom, goldMat);
      door.position.set(0, 0.35, -0.01);
      modelGroup.add(door);

      // Side decorative palm tree shapes
      const palmTrunkGeom = trackGeometry(new THREE.CylinderGeometry(0.03, 0.05, 0.8, 6));
      const palmLeavesGeom = trackGeometry(new THREE.SphereGeometry(0.2, 8, 8));
      
      const palmTree1 = new THREE.Group();
      const pt = new THREE.Mesh(palmTrunkGeom, woodMat);
      pt.position.y = 0.4;
      pt.rotation.z = -0.1;
      palmTree1.add(pt);
      const pl = new THREE.Mesh(palmLeavesGeom, leafMat);
      pl.position.set(-0.05, 0.8, 0);
      pl.scale.set(1.5, 0.4, 1.5);
      palmTree1.add(pl);
      palmTree1.position.set(-1.6, 0, 0.6);
      modelGroup.add(palmTree1);

      const palmTree2 = new THREE.Group();
      const pt2 = new THREE.Mesh(palmTrunkGeom, woodMat);
      pt2.position.y = 0.4;
      pt2.rotation.z = 0.1;
      palmTree2.add(pt2);
      const pl2 = new THREE.Mesh(palmLeavesGeom, leafMat);
      pl2.position.set(0.05, 0.8, 0);
      pl2.scale.set(1.5, 0.4, 1.5);
      palmTree2.add(pl2);
      palmTree2.position.set(1.6, 0, 0.6);
      modelGroup.add(palmTree2);

    } else {
      // DEFAULT PREMIUM RESIDENCE BLUEPRINT for other featured property ids
      // Generates a sleek modern bento-style luxury villa block
      const groundGeom = trackGeometry(new THREE.BoxGeometry(3.8, 0.08, 3.8));
      const ground = new THREE.Mesh(groundGeom, grassMat);
      ground.position.y = -0.04;
      modelGroup.add(ground);

      const level1Geom = trackGeometry(new THREE.BoxGeometry(1.6, 0.7, 1.6));
      const l1 = new THREE.Mesh(level1Geom, plasterMat);
      l1.position.set(-0.3, 0.35, -0.3);
      modelGroup.add(l1);

      const level2Geom = trackGeometry(new THREE.BoxGeometry(1.2, 0.6, 1.2));
      const l2 = new THREE.Mesh(level2Geom, darkTrimMat);
      l2.position.set(0.2, 1.0, 0.1);
      modelGroup.add(l2);

      const supportGeom = trackGeometry(new THREE.BoxGeometry(0.06, 0.7, 0.06));
      const support = new THREE.Mesh(supportGeom, goldMat);
      support.position.set(0.6, 0.35, 0.6);
      modelGroup.add(support);

      // Gold decorative stripes on the structure
      const stripeGeom = trackGeometry(new THREE.BoxGeometry(1.62, 0.04, 1.62));
      const stripe = new THREE.Mesh(stripeGeom, goldMat);
      stripe.position.set(-0.3, 0.7, -0.3);
      modelGroup.add(stripe);

      // Minimal glowing glass section
      const glassCubeGeom = trackGeometry(new THREE.BoxGeometry(0.8, 0.5, 0.8));
      const glassBlock = new THREE.Mesh(glassCubeGeom, glassMat);
      glassBlock.position.set(-0.3, 1.0, -0.3);
      modelGroup.add(glassBlock);
    }

    // 5. Lights setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xD4AF37, 2.0); // Gold-tinted main light
    dirLight1.position.set(6, 10, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x162E5C, 1.2); // Cool back-filling blue light
    dirLight2.position.set(-6, 4, -4);
    scene.add(dirLight2);

    const pointGlow = new THREE.PointLight(0xD4AF37, 1.5, 8); // Golden core accent pointlight
    pointGlow.position.set(0, 1.5, 0);
    scene.add(pointGlow);

    setLoading(false);

    // 6. User Orbit mouse-drag control variables (Manual control)
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    
    // Drag rotation handlers
    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      setAutoRotate(false); // Stop auto-rotation once user interacts
      setInteractionHint(false); // Remove floating hint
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

      // Orbit model group based on mouse movement delta
      modelGroup.rotation.y += deltaMove.x * 0.015;
      modelGroup.rotation.x += deltaMove.y * 0.01;
      
      // Limit vertical rotation to avoid flipping upside down
      modelGroup.rotation.x = Math.max(-0.5, Math.min(0.8, modelGroup.rotation.x));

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

    // 7. Render & Animation Loop
    let clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // If auto-rotation is active, gently turn model
      if (autoRotate && !isDragging) {
        modelGroup.rotation.y = elapsed * 0.28;
        // Float model up/down slightly
        modelGroup.position.y = -0.2 + Math.sin(elapsed * 1.5) * 0.06;
      }

      // Render scene
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // 8. Resize Observer
    const resizeHandler = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight || 224;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(() => {
      resizeHandler();
    });
    resizeObserver.observe(container);

    // 9. CLEANUP / DISPOSE ON UNMOUNT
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

      // Dispose Geometries and Materials
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      scene.clear();
      renderer.dispose();
    };
  }, [propertyId, autoRotate]);

  // View control interactions
  const handleZoom = (amount: number) => {
    const camera = cameraRef.current;
    if (!camera) return;
    camera.position.z = Math.max(4.5, Math.min(12, camera.position.z + amount));
  };

  const handleManualRotate = () => {
    const model = modelGroupRef.current;
    if (!model) return;
    setAutoRotate(false);
    model.rotation.y += 0.5;
  };

  return (
    <div className="relative w-full h-full bg-slate-950/40 rounded-xl overflow-hidden border border-brand-gold/10 flex items-center justify-center select-none group/viewer">
      
      {/* Absolute Loading Backdrop */}
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-brand-blue-dark">
          <div className="w-8 h-8 border-2 border-brand-gold/30 border-t-brand-gold rounded-full animate-spin mb-2" />
          <span className="font-sans text-[9px] text-brand-gold uppercase tracking-widest font-semibold animate-pulse">
            Rendering Blueprint 3D...
          </span>
        </div>
      )}

      {/* Touch-Drag Overlay Guide Hint */}
      {interactionHint && !loading && (
        <div className="absolute inset-x-0 bottom-12 text-center pointer-events-none z-10 animate-pulse px-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-blue-dark/90 border border-brand-gold/30 font-sans text-[9px] text-brand-gold uppercase tracking-widest font-semibold shadow-lg">
            <RotateCw className="w-2.5 h-2.5 animate-spin" />
            Drag or Swipe to Orbit 3D Blueprint
          </span>
        </div>
      )}

      {/* Core 3D canvas container */}
      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
        title="Interactive 3D structural model"
      />

      {/* Floating Controls Overlay */}
      <div className="absolute top-2 right-2 flex flex-col gap-1.5 z-10 opacity-60 hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={() => handleZoom(-0.8)}
          className="p-1.5 rounded-lg bg-brand-blue-dark/80 border border-brand-gold/20 text-brand-gold hover:bg-brand-gold hover:text-brand-blue-dark transition-all duration-300 cursor-pointer"
          title="Zoom In"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => handleZoom(0.8)}
          className="p-1.5 rounded-lg bg-brand-blue-dark/80 border border-brand-gold/20 text-brand-gold hover:bg-brand-gold hover:text-brand-blue-dark transition-all duration-300 cursor-pointer"
          title="Zoom Out"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`p-1.5 rounded-lg border transition-all duration-300 cursor-pointer ${
            autoRotate 
              ? 'bg-brand-gold/25 border-brand-gold text-brand-gold' 
              : 'bg-brand-blue-dark/80 border-brand-gold/20 text-brand-gold/70 hover:bg-brand-gold hover:text-brand-blue-dark'
          }`}
          title={autoRotate ? "Pause Auto-Rotation" : "Enable Auto-Rotation"}
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Floating Property Identity Label */}
      <div className="absolute bottom-2 left-2 z-10 pointer-events-none bg-brand-blue-dark/70 border border-white/5 backdrop-blur-sm px-2.5 py-1 rounded-md">
        <div className="flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-brand-gold" />
          <span className="font-mono text-[9px] text-white tracking-wider font-semibold uppercase">
            3D MODEL {propertyId === 'prop-1' ? 'A_01' : propertyId === 'prop-2' ? 'B_02' : 'X_99'}
          </span>
        </div>
      </div>

    </div>
  );
}
