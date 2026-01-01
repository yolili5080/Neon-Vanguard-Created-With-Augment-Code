import * as THREE from 'three';
import { createTexture } from './TextureGenerator';

// Advanced FPS arena environment
export function createEnvironment(scene: THREE.Scene): THREE.Box3[] {
  const colliders: THREE.Box3[] = [];

  // Enhanced floor with futuristic panels
  createFloor(scene);
  
  // Create the "Augment Code" 3D text display in front of player
  createAugmentCodeText(scene);

  // Advanced structural elements
  createCorePillars(scene, colliders);
  createArenaBarriers(scene, colliders);
  createElevatedPlatforms(scene, colliders);
  
  // Perimeter walls
  createPerimeterWalls(scene, colliders);
  
  // Atmospheric elements
  createNeonGrid(scene);
  createHolographicDisplays(scene);
  createLightBeacons(scene);
  createFloatingPlatforms(scene);
  createSkybox(scene);
  createAtmosphericParticles(scene);

  return colliders;
}

function createFloor(scene: THREE.Scene): void {
  // Main floor with tech panels
  const floorGroup = new THREE.Group();

  // Base floor
  const floorTex = createTexture('grid');
  floorTex.repeat.set(150, 150);
  
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(400, 400),
    new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.7,
      metalness: 0.4,
      color: 0x0a0a12,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  floorGroup.add(floor);

  // Tech panel grid on floor
  const panelColors = [0x00ffff, 0xff00ff];
  for (let x = -5; x <= 5; x++) {
    for (let z = -5; z <= 5; z++) {
      if (Math.abs(x) < 2 && Math.abs(z) < 2) continue; // Leave center clear
      
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(8, 8),
        new THREE.MeshBasicMaterial({
          color: panelColors[(x + z) % 2 === 0 ? 0 : 1],
          transparent: true,
          opacity: 0.03,
        })
      );
      panel.rotation.x = -Math.PI / 2;
      panel.position.set(x * 15, 0.02, z * 15);
      floorGroup.add(panel);

      // Panel border
      const borderGeo = new THREE.EdgesGeometry(new THREE.PlaneGeometry(8, 8));
      const border = new THREE.LineSegments(
        borderGeo,
        new THREE.LineBasicMaterial({
          color: panelColors[(x + z) % 2 === 0 ? 0 : 1],
          transparent: true,
          opacity: 0.15,
        })
      );
      border.rotation.x = -Math.PI / 2;
      border.position.set(x * 15, 0.03, z * 15);
      floorGroup.add(border);
    }
  }

  scene.add(floorGroup);
}

function createAugmentCodeText(scene: THREE.Scene): void {
  const group = new THREE.Group();

  // Holographic base platform
  const basePlatform = new THREE.Mesh(
    new THREE.CylinderGeometry(6, 7, 0.5, 8),
    new THREE.MeshStandardMaterial({
      color: 0x0a0a1a,
      roughness: 0.2,
      metalness: 0.9,
      emissive: 0x002233,
      emissiveIntensity: 0.5,
    })
  );
  basePlatform.position.y = 0.25;
  group.add(basePlatform);

  // Energy field effect
  const fieldGeo = new THREE.CylinderGeometry(5.5, 5.5, 6, 32, 1, true);
  const fieldMat = new THREE.MeshBasicMaterial({
    color: 0x00ffff,
    transparent: true,
    opacity: 0.05,
    side: THREE.DoubleSide,
  });
  const field = new THREE.Mesh(fieldGeo, fieldMat);
  field.position.y = 4;
  group.add(field);

  // "AUGMENT" text using canvas texture
  const augmentPlane = createTextPlane('AUGMENT', '#00ffff', 10, 2);
  augmentPlane.position.set(0, 6, 0);
  group.add(augmentPlane);

  // "CODE" text using canvas texture
  const codePlane = createTextPlane('CODE', '#ff00ff', 6, 1.5);
  codePlane.position.set(0, 4, 0);
  group.add(codePlane);

  // Decorative rings below text
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(4, 0.05, 8, 64),
    new THREE.MeshBasicMaterial({ color: 0x00ffff, transparent: true, opacity: 0.6 })
  );
  ring1.rotation.x = Math.PI / 2;
  ring1.position.y = 2;
  ring1.name = 'rotating-ring';
  ring1.userData.speed = 0.5;
  group.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(4.5, 0.05, 8, 64),
    new THREE.MeshBasicMaterial({ color: 0xff00ff, transparent: true, opacity: 0.5 })
  );
  ring2.rotation.x = Math.PI / 2;
  ring2.position.y = 2.2;
  ring2.name = 'rotating-ring-2';
  ring2.userData.speed = -0.3;
  group.add(ring2);

  // Lights
  const mainLight = new THREE.PointLight(0x00ffff, 3, 20);
  mainLight.position.y = 6;
  group.add(mainLight);

  const accentLight = new THREE.PointLight(0xff00ff, 2, 15);
  accentLight.position.y = 4;
  group.add(accentLight);

  // Position directly in front of player spawn
  group.position.set(0, 0, -8);
  group.name = 'holographic-display';
  scene.add(group);
}

function createTextPlane(text: string, color: string, width: number, height: number): THREE.Mesh {
  // Create canvas for text rendering
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  
  // High resolution for crisp text
  const scale = 4;
  canvas.width = 512 * scale;
  canvas.height = 128 * scale;
  
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Draw text
  ctx.fillStyle = color;
  ctx.font = `bold ${80 * scale}px Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  
  // Add glow effect
  ctx.shadowColor = color;
  ctx.shadowBlur = 20 * scale;
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  
  // Create texture from canvas
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  
  // Create plane with texture
  const geometry = new THREE.PlaneGeometry(width, height);
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = `text-${text.toLowerCase()}`;
  
  return mesh;
}

function createCorePillars(scene: THREE.Scene, colliders: THREE.Box3[]): void {
  const pillarMat = new THREE.MeshStandardMaterial({
    map: createTexture('wall'),
    roughness: 0.5,
    metalness: 0.6,
  });

  // 8 main pillars around the arena
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const dist = 35;
    const x = Math.cos(angle) * dist;
    const z = Math.sin(angle) * dist;

    const pillar = createAdvancedPillar(pillarMat, i);
    pillar.position.set(x, 0, z);
    pillar.rotation.y = -angle;
    scene.add(pillar);
    
    // Add collision for main column
    const colBox = new THREE.Box3().setFromCenterAndSize(
      new THREE.Vector3(x, 10, z),
      new THREE.Vector3(4, 20, 4)
    );
    colliders.push(colBox);
  }
}

function createAdvancedPillar(material: THREE.MeshStandardMaterial, index: number): THREE.Group {
  const pillar = new THREE.Group();
  const height = 22;
  const isEven = index % 2 === 0;
  const accentColor = isEven ? 0x00ffff : 0xff00ff;

  // Base
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(5, 1.5, 5),
    new THREE.MeshStandardMaterial({
      color: 0x1a1a2e,
      roughness: 0.3,
      metalness: 0.8,
    })
  );
  base.position.y = 0.75;
  pillar.add(base);

  // Main column
  const column = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, height, 3.5),
    material
  );
  column.position.y = height / 2 + 1.5;
  column.castShadow = true;
  column.receiveShadow = true;
  pillar.add(column);

  // Decorative extrusions
  const extrusionPositions = [
    { y: 5, scale: 1.2 },
    { y: 12, scale: 1.3 },
    { y: 19, scale: 1.1 },
  ];

  extrusionPositions.forEach((ext) => {
    const extrusion = new THREE.Mesh(
      new THREE.BoxGeometry(4.2 * ext.scale, 0.8, 4.2 * ext.scale),
      material
    );
    extrusion.position.y = ext.y;
    pillar.add(extrusion);
  });

  // Neon strips
  const stripGeo = new THREE.BoxGeometry(0.12, height - 2, 0.12);
  const stripMat = new THREE.MeshBasicMaterial({
    color: accentColor,
    transparent: true,
    opacity: 0.8,
  });

  const corners = [
    { x: 1.9, z: 1.9 },
    { x: -1.9, z: 1.9 },
    { x: 1.9, z: -1.9 },
    { x: -1.9, z: -1.9 },
  ];

  corners.forEach((pos) => {
    const strip = new THREE.Mesh(stripGeo, stripMat);
    strip.position.set(pos.x, height / 2 + 1.5, pos.z);
    pillar.add(strip);
  });

  // Energy rings
  [7, 14, 20].forEach((y, i) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.5, 0.1, 8, 32),
      new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.7,
      })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    ring.name = `pillar-ring-${index}-${i}`;
    pillar.add(ring);
  });

  // Top cap
  const cap = new THREE.Mesh(
    new THREE.BoxGeometry(5, 2, 5),
    new THREE.MeshStandardMaterial({
      color: 0x1a1a2e,
      roughness: 0.3,
      metalness: 0.8,
      emissive: accentColor,
      emissiveIntensity: 0.2,
    })
  );
  cap.position.y = height + 2;
  pillar.add(cap);

  // Point light
  const light = new THREE.PointLight(accentColor, 1, 20);
  light.position.y = height / 2;
  pillar.add(light);

  return pillar;
}

function createArenaBarriers(scene: THREE.Scene, colliders: THREE.Box3[]): void {
  const barrierMat = new THREE.MeshStandardMaterial({
    map: createTexture('crate'),
    roughness: 0.6,
    metalness: 0.4,
  });

  // Strategic cover positions
  const barriers = [
    { x: 15, z: 15, w: 4, h: 3, d: 2, ry: 0.3 },
    { x: -15, z: 15, w: 3, h: 4, d: 3, ry: -0.2 },
    { x: 15, z: -15, w: 5, h: 2.5, d: 2.5, ry: 0.5 },
    { x: -15, z: -15, w: 4, h: 3.5, d: 2, ry: -0.4 },
    { x: 25, z: 0, w: 3, h: 5, d: 3, ry: 0 },
    { x: -25, z: 0, w: 3, h: 5, d: 3, ry: 0 },
    { x: 0, z: 25, w: 6, h: 2, d: 2, ry: 0 },
    { x: 0, z: -35, w: 6, h: 2, d: 2, ry: 0 },
    // Additional scattered cover
    { x: 40, z: 20, w: 4, h: 4, d: 4, ry: 0.7 },
    { x: -40, z: 20, w: 3, h: 5, d: 3, ry: -0.5 },
    { x: 40, z: -20, w: 5, h: 3, d: 2, ry: 0.2 },
    { x: -40, z: -20, w: 4, h: 4, d: 4, ry: -0.3 },
    { x: 20, z: 40, w: 3, h: 6, d: 3, ry: 0.4 },
    { x: -20, z: 40, w: 4, h: 3, d: 4, ry: -0.6 },
    { x: 20, z: -40, w: 5, h: 4, d: 3, ry: 0.1 },
    { x: -20, z: -40, w: 3, h: 5, d: 3, ry: -0.2 },
  ];

  barriers.forEach((b, i) => {
    const barrier = new THREE.Mesh(
      new THREE.BoxGeometry(b.w, b.h, b.d),
      barrierMat
    );
    barrier.position.set(b.x, b.h / 2, b.z);
    barrier.rotation.y = b.ry;
    barrier.castShadow = true;
    barrier.receiveShadow = true;
    scene.add(barrier);

    // Add accent strip
    const stripColor = i % 2 === 0 ? 0x00ffff : 0xff00ff;
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(b.w + 0.1, 0.1, b.d + 0.1),
      new THREE.MeshBasicMaterial({
        color: stripColor,
        transparent: true,
        opacity: 0.6,
      })
    );
    strip.position.set(b.x, b.h + 0.05, b.z);
    strip.rotation.y = b.ry;
    scene.add(strip);

    colliders.push(new THREE.Box3().setFromObject(barrier));
  });
}

function createElevatedPlatforms(scene: THREE.Scene, colliders: THREE.Box3[]): void {
  const platformPositions = [
    { x: 50, z: 50, size: 8, height: 4 },
    { x: -50, z: 50, size: 8, height: 4 },
    { x: 50, z: -50, size: 8, height: 4 },
    { x: -50, z: -50, size: 8, height: 4 },
  ];

  platformPositions.forEach((p, i) => {
    const isEven = i % 2 === 0;
    const color = isEven ? 0x00ffff : 0xff00ff;

    // Platform base
    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(p.size / 2, p.size / 2 + 0.5, 0.8, 8),
      new THREE.MeshStandardMaterial({
        color: 0x1a1a2e,
        roughness: 0.3,
        metalness: 0.8,
      })
    );
    platform.position.set(p.x, p.height, p.z);
    scene.add(platform);

    // Edge glow
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(p.size / 2, 0.1, 8, 32),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.8,
      })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(p.x, p.height + 0.45, p.z);
    scene.add(ring);

    // Support pillars
    for (let j = 0; j < 4; j++) {
      const angle = (j / 4) * Math.PI * 2 + Math.PI / 4;
      const px = p.x + Math.cos(angle) * (p.size / 2 - 1);
      const pz = p.z + Math.sin(angle) * (p.size / 2 - 1);

      const support = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.4, p.height, 8),
        new THREE.MeshStandardMaterial({
          color: 0x2a2a3e,
          roughness: 0.4,
          metalness: 0.7,
        })
      );
      support.position.set(px, p.height / 2, pz);
      scene.add(support);
    }

    // Light
    const light = new THREE.PointLight(color, 1.5, 25);
    light.position.set(p.x, p.height + 2, p.z);
    scene.add(light);
  });
}

function createPerimeterWalls(scene: THREE.Scene, colliders: THREE.Box3[]): void {
  const wallMat = new THREE.MeshStandardMaterial({
    map: createTexture('metal'),
    roughness: 0.4,
    metalness: 0.8,
  });

  const wallHeight = 30;
  const arenaSize = 100;

  const walls = [
    { x: 0, z: arenaSize, rotY: 0 },
    { x: 0, z: -arenaSize, rotY: 0 },
    { x: arenaSize, z: 0, rotY: Math.PI / 2 },
    { x: -arenaSize, z: 0, rotY: Math.PI / 2 },
  ];

  walls.forEach((w, wallIndex) => {
    // Main wall
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(arenaSize * 2, wallHeight, 3),
      wallMat
    );
    wall.position.set(w.x, wallHeight / 2, w.z);
    wall.rotation.y = w.rotY;
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);

    // Neon accent lines
    const lineColors = [0xff00ff, 0x00ffff, 0xff00ff];
    [4, wallHeight / 2, wallHeight - 4].forEach((h, i) => {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(arenaSize * 2 - 6, 0.2, 0.15),
        new THREE.MeshBasicMaterial({
          color: lineColors[i],
          transparent: true,
          opacity: 0.7,
        })
      );
      
      if (w.rotY === 0) {
        line.position.set(w.x, h, w.z + (w.z > 0 ? -1.6 : 1.6));
      } else {
        line.position.set(w.x + (w.x > 0 ? -1.6 : 1.6), h, w.z);
        line.rotation.y = w.rotY;
      }
      scene.add(line);
    });

    // Wall panels
    for (let i = 0; i < 8; i++) {
      const panelX = (i - 3.5) * 22;
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(10, 6),
        new THREE.MeshBasicMaterial({
          color: wallIndex % 2 === 0 ? 0x00ffff : 0xff00ff,
          transparent: true,
          opacity: 0.08,
          side: THREE.DoubleSide,
        })
      );

      if (w.rotY === 0) {
        panel.position.set(panelX, 12 + (i % 3) * 3, w.z + (w.z > 0 ? -1.7 : 1.7));
      } else {
        panel.position.set(w.x + (w.x > 0 ? -1.7 : 1.7), 12 + (i % 3) * 3, panelX);
        panel.rotation.y = Math.PI / 2;
      }
      scene.add(panel);
    }

    colliders.push(new THREE.Box3().setFromObject(wall));
  });
}

function createNeonGrid(scene: THREE.Scene): void {
  const gridGroup = new THREE.Group();

  // Main grid lines
  for (let i = -8; i <= 8; i++) {
    if (i === 0) continue;
    
    const color = i % 2 === 0 ? 0x00ffff : 0xff00ff;
    const opacity = 0.25;

    // X lines
    const lineX = new THREE.Mesh(
      new THREE.BoxGeometry(160, 0.08, 0.3),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
    );
    lineX.position.set(0, 0.04, i * 10);
    gridGroup.add(lineX);

    // Z lines
    const lineZ = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.08, 160),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
    );
    lineZ.position.set(i * 10, 0.04, 0);
    gridGroup.add(lineZ);
  }

  scene.add(gridGroup);
}

function createHolographicDisplays(scene: THREE.Scene): void {
  const displays = [
    { x: 45, y: 15, z: 30, w: 8, h: 5 },
    { x: -45, y: 12, z: -25, w: 7, h: 4 },
    { x: 30, y: 18, z: -50, w: 9, h: 5 },
    { x: -35, y: 14, z: 45, w: 6, h: 6 },
  ];

  displays.forEach((d, i) => {
    const group = new THREE.Group();
    const color = i % 2 === 0 ? 0x00ffff : 0xff00ff;

    // Main display
    const display = new THREE.Mesh(
      new THREE.PlaneGeometry(d.w, d.h),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.15,
        side: THREE.DoubleSide,
      })
    );
    group.add(display);

    // Frame
    const frameGeo = new THREE.EdgesGeometry(new THREE.PlaneGeometry(d.w, d.h));
    const frame = new THREE.LineSegments(
      frameGeo,
      new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.8,
      })
    );
    group.add(frame);

    // Data lines
    for (let j = 0; j < 5; j++) {
      const lineWidth = d.w * 0.3 + Math.random() * d.w * 0.5;
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(lineWidth, 0.12, 0.02),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.4,
        })
      );
      line.position.y = (j - 2) * 0.7;
      line.position.x = (Math.random() - 0.5) * (d.w - lineWidth) * 0.5;
      line.position.z = 0.05;
      group.add(line);
    }

    group.position.set(d.x, d.y, d.z);
    group.rotation.y = Math.atan2(-d.x, -d.z);
    group.name = `holo-panel-${i}`;
    scene.add(group);
  });
}

function createLightBeacons(scene: THREE.Scene): void {
  const beacons = [
    { x: 80, z: 80 },
    { x: -80, z: 80 },
    { x: 80, z: -80 },
    { x: -80, z: -80 },
    { x: 0, z: 90 },
    { x: 0, z: -90 },
    { x: 90, z: 0 },
    { x: -90, z: 0 },
  ];

  beacons.forEach((b, i) => {
    const color = i % 2 === 0 ? 0x00ffff : 0xff00ff;

    // Light beam
    const beam = new THREE.Mesh(
      new THREE.ConeGeometry(4, 60, 32, 1, true),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.06,
        side: THREE.DoubleSide,
      })
    );
    beam.position.set(b.x, 30, b.z);
    scene.add(beam);

    // Base
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(2, 2.5, 0.5, 16),
      new THREE.MeshStandardMaterial({
        color: 0x1a1a2e,
        roughness: 0.3,
        metalness: 0.8,
        emissive: color,
        emissiveIntensity: 0.3,
      })
    );
    base.position.set(b.x, 0.25, b.z);
    scene.add(base);

    // Ground ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.5, 3.5, 32),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(b.x, 0.02, b.z);
    scene.add(ring);

    // Spot light
    const spot = new THREE.SpotLight(color, 3, 80, Math.PI / 8, 0.5);
    spot.position.set(b.x, 0.5, b.z);
    spot.target.position.set(b.x, 60, b.z);
    scene.add(spot);
    scene.add(spot.target);
  });
}

function createFloatingPlatforms(scene: THREE.Scene): void {
  const platforms = [
    { x: 60, y: 25, z: 0, size: 6 },
    { x: -60, y: 30, z: 0, size: 5 },
    { x: 0, y: 35, z: 60, size: 7 },
    { x: 0, y: 28, z: -60, size: 5 },
  ];

  platforms.forEach((p, i) => {
    const color = i % 2 === 0 ? 0x00ffff : 0xff00ff;

    // Platform
    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(p.size, p.size + 0.5, 0.6, 8),
      new THREE.MeshStandardMaterial({
        color: 0x1a1a2e,
        roughness: 0.3,
        metalness: 0.8,
        emissive: color,
        emissiveIntensity: 0.1,
      })
    );
    platform.position.set(p.x, p.y, p.z);
    scene.add(platform);

    // Edge glow
    const edge = new THREE.Mesh(
      new THREE.TorusGeometry(p.size, 0.12, 8, 32),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.8,
      })
    );
    edge.rotation.x = Math.PI / 2;
    edge.position.set(p.x, p.y + 0.35, p.z);
    scene.add(edge);

    // Underside glow
    const underglow = new THREE.Mesh(
      new THREE.CircleGeometry(p.size * 0.8, 32),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide,
      })
    );
    underglow.rotation.x = Math.PI / 2;
    underglow.position.set(p.x, p.y - 0.35, p.z);
    scene.add(underglow);

    // Point light
    const light = new THREE.PointLight(color, 1, 30);
    light.position.set(p.x, p.y + 2, p.z);
    scene.add(light);
  });
}

function createSkybox(scene: THREE.Scene): void {
  // Distant geometric shapes
  const shapes = [
    { x: 150, y: 70, z: 100, scale: 12, type: 'octahedron' },
    { x: -130, y: 80, z: -80, scale: 15, type: 'octahedron' },
    { x: 100, y: 60, z: -120, scale: 10, type: 'icosahedron' },
    { x: -100, y: 55, z: 100, scale: 18, type: 'tetrahedron' },
    { x: 0, y: 100, z: -150, scale: 20, type: 'octahedron' },
  ];

  shapes.forEach((s, i) => {
    let geo: THREE.BufferGeometry;
    switch (s.type) {
      case 'octahedron': geo = new THREE.OctahedronGeometry(s.scale); break;
      case 'icosahedron': geo = new THREE.IcosahedronGeometry(s.scale); break;
      case 'tetrahedron': geo = new THREE.TetrahedronGeometry(s.scale); break;
      default: geo = new THREE.OctahedronGeometry(s.scale);
    }

    const color = i % 2 === 0 ? 0x00ffff : 0xff00ff;

    // Wireframe
    const wire = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({
        color,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    );
    wire.position.set(s.x, s.y, s.z);
    wire.name = `sky-shape-${i}`;
    scene.add(wire);

    // Inner solid
    const inner = new THREE.Mesh(
      geo.clone(),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.08,
      })
    );
    inner.scale.setScalar(0.6);
    inner.position.copy(wire.position);
    inner.name = `sky-shape-inner-${i}`;
    scene.add(inner);
  });

  // Horizon grid
  const horizonGeo = new THREE.PlaneGeometry(800, 300, 80, 30);
  const horizon = new THREE.Mesh(
    horizonGeo,
    new THREE.MeshBasicMaterial({
      color: 0xff00ff,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    })
  );
  horizon.rotation.x = -Math.PI / 2.2;
  horizon.position.set(0, -20, -250);
  scene.add(horizon);
}

function createAtmosphericParticles(scene: THREE.Scene): void {
  const count = 1200;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const cyan = new THREE.Color(0x00ffff);
  const magenta = new THREE.Color(0xff00ff);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 300;
    positions[i * 3 + 1] = Math.random() * 80;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 300;

    const blend = Math.random();
    const color = cyan.clone().lerp(magenta, blend);
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particles = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size: 0.5,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    })
  );
  particles.name = 'atmosphere-particles';
  scene.add(particles);
}
