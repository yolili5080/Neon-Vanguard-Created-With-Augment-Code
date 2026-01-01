import * as THREE from 'three';

export type PowerUpType = 'health' | 'speed' | 'damage' | 'shield';

interface PowerUpConfig {
  color: number;
  glowColor: number;
  icon: string;
  duration: number; // 0 = instant, >0 = buff duration in seconds
}

export const POWER_UP_CONFIG: Record<PowerUpType, PowerUpConfig> = {
  health: { color: 0x00ff00, glowColor: 0x00ff88, icon: '+', duration: 0 },
  speed: { color: 0x00ffff, glowColor: 0x88ffff, icon: '»', duration: 8 },
  damage: { color: 0xff4400, glowColor: 0xff8844, icon: '★', duration: 10 },
  shield: { color: 0x8800ff, glowColor: 0xaa44ff, icon: '◆', duration: 6 },
};

export function createPowerUpModel(type: PowerUpType): THREE.Group {
  const config = POWER_UP_CONFIG[type];
  const group = new THREE.Group();
  group.userData.type = type;

  // Outer rotating ring
  const ringGeo = new THREE.TorusGeometry(0.5, 0.05, 8, 32);
  const ringMat = new THREE.MeshBasicMaterial({
    color: config.color,
    transparent: true,
    opacity: 0.8,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.name = 'powerup-ring';
  group.add(ring);

  // Second ring (perpendicular)
  const ring2 = ring.clone();
  ring2.rotation.x = 0;
  ring2.rotation.y = Math.PI / 2;
  ring2.name = 'powerup-ring2';
  group.add(ring2);

  // Core sphere
  const coreGeo = new THREE.IcosahedronGeometry(0.25, 1);
  const coreMat = new THREE.MeshStandardMaterial({
    color: config.color,
    emissive: config.glowColor,
    emissiveIntensity: 0.8,
    metalness: 0.9,
    roughness: 0.2,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  core.name = 'powerup-core';
  group.add(core);

  // Inner glow
  const glowGeo = new THREE.SphereGeometry(0.35, 16, 16);
  const glowMat = new THREE.MeshBasicMaterial({
    color: config.glowColor,
    transparent: true,
    opacity: 0.3,
  });
  const glow = new THREE.Mesh(glowGeo, glowMat);
  group.add(glow);

  // Outer glow (larger, more transparent)
  const outerGlowGeo = new THREE.SphereGeometry(0.6, 16, 16);
  const outerGlowMat = new THREE.MeshBasicMaterial({
    color: config.glowColor,
    transparent: true,
    opacity: 0.15,
  });
  const outerGlow = new THREE.Mesh(outerGlowGeo, outerGlowMat);
  group.add(outerGlow);

  // Point light
  const light = new THREE.PointLight(config.color, 1, 8);
  group.add(light);

  // Floating particles around the power-up
  const particleCount = 8;
  for (let i = 0; i < particleCount; i++) {
    const particleGeo = new THREE.BoxGeometry(0.05, 0.05, 0.05);
    const particleMat = new THREE.MeshBasicMaterial({
      color: config.color,
      transparent: true,
      opacity: 0.8,
    });
    const particle = new THREE.Mesh(particleGeo, particleMat);
    particle.name = `particle-${i}`;
    particle.userData.angle = (i / particleCount) * Math.PI * 2;
    particle.userData.radius = 0.7;
    particle.userData.speed = 2 + Math.random();
    group.add(particle);
  }

  return group;
}

// Animate a power-up
export function animatePowerUp(group: THREE.Group, time: number): void {
  // Bob up and down
  group.position.y = 1.2 + Math.sin(time * 2) * 0.2;

  // Rotate core
  const core = group.getObjectByName('powerup-core');
  if (core) {
    core.rotation.y = time * 1.5;
    core.rotation.x = time * 0.8;
  }

  // Rotate rings
  const ring = group.getObjectByName('powerup-ring');
  const ring2 = group.getObjectByName('powerup-ring2');
  if (ring) ring.rotation.z = time * 2;
  if (ring2) ring2.rotation.z = -time * 1.5;

  // Animate particles
  group.children.forEach((child) => {
    if (child.name.startsWith('particle-')) {
      const angle = child.userData.angle + time * child.userData.speed;
      const radius = child.userData.radius;
      child.position.x = Math.cos(angle) * radius;
      child.position.z = Math.sin(angle) * radius;
      child.position.y = Math.sin(time * 3 + child.userData.angle) * 0.3;
    }
  });
}
