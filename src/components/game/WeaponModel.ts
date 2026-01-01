import * as THREE from 'three';

// Creates a detailed 3D gun model for first-person view
export function createWeaponModel(): THREE.Group {
  const weaponGroup = new THREE.Group();

  // Materials
  const gunBodyMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a2e,
    roughness: 0.3,
    metalness: 0.9,
  });

  const gunAccentMat = new THREE.MeshStandardMaterial({
    color: 0x00ffff,
    roughness: 0.2,
    metalness: 0.8,
    emissive: 0x00ffff,
    emissiveIntensity: 0.3,
  });

  const gunGlowMat = new THREE.MeshBasicMaterial({
    color: 0x00ffff,
    transparent: true,
    opacity: 0.8,
  });

  // Main body
  const bodyGeo = new THREE.BoxGeometry(0.08, 0.12, 0.5);
  const body = new THREE.Mesh(bodyGeo, gunBodyMat);
  body.position.set(0, 0, 0);
  weaponGroup.add(body);

  // Barrel
  const barrelGeo = new THREE.CylinderGeometry(0.025, 0.03, 0.35, 8);
  const barrel = new THREE.Mesh(barrelGeo, gunBodyMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.02, -0.35);
  weaponGroup.add(barrel);

  // Barrel outer ring
  const barrelRingGeo = new THREE.TorusGeometry(0.035, 0.008, 8, 16);
  const barrelRing = new THREE.Mesh(barrelRingGeo, gunAccentMat);
  barrelRing.position.set(0, 0.02, -0.5);
  weaponGroup.add(barrelRing);

  // Muzzle
  const muzzleGeo = new THREE.CylinderGeometry(0.04, 0.035, 0.08, 8);
  const muzzle = new THREE.Mesh(muzzleGeo, gunBodyMat);
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(0, 0.02, -0.55);
  weaponGroup.add(muzzle);

  // Upper receiver / sight rail
  const railGeo = new THREE.BoxGeometry(0.04, 0.03, 0.3);
  const rail = new THREE.Mesh(railGeo, gunBodyMat);
  rail.position.set(0, 0.075, -0.05);
  weaponGroup.add(rail);

  // Holographic sight base
  const sightBaseGeo = new THREE.BoxGeometry(0.05, 0.04, 0.1);
  const sightBase = new THREE.Mesh(sightBaseGeo, gunBodyMat);
  sightBase.position.set(0, 0.11, -0.05);
  weaponGroup.add(sightBase);

  // Sight frame
  const sightFrameGeo = new THREE.BoxGeometry(0.045, 0.05, 0.005);
  const sightFrame1 = new THREE.Mesh(sightFrameGeo, gunAccentMat);
  sightFrame1.position.set(0, 0.155, -0.02);
  weaponGroup.add(sightFrame1);

  const sightFrame2 = new THREE.Mesh(sightFrameGeo, gunAccentMat);
  sightFrame2.position.set(0, 0.155, -0.08);
  weaponGroup.add(sightFrame2);

  // Grip
  const gripGeo = new THREE.BoxGeometry(0.06, 0.15, 0.08);
  const grip = new THREE.Mesh(gripGeo, gunBodyMat);
  grip.rotation.x = -0.3;
  grip.position.set(0, -0.1, 0.1);
  weaponGroup.add(grip);

  // Trigger guard
  const guardGeo = new THREE.TorusGeometry(0.03, 0.006, 8, 16, Math.PI);
  const guard = new THREE.Mesh(guardGeo, gunBodyMat);
  guard.rotation.y = Math.PI / 2;
  guard.rotation.z = Math.PI;
  guard.position.set(0, -0.03, 0.06);
  weaponGroup.add(guard);

  // Trigger
  const triggerGeo = new THREE.BoxGeometry(0.01, 0.03, 0.015);
  const trigger = new THREE.Mesh(triggerGeo, gunAccentMat);
  trigger.position.set(0, -0.02, 0.04);
  weaponGroup.add(trigger);

  // Magazine
  const magGeo = new THREE.BoxGeometry(0.05, 0.12, 0.06);
  const mag = new THREE.Mesh(magGeo, gunBodyMat);
  mag.position.set(0, -0.12, 0.02);
  weaponGroup.add(mag);

  // Energy core (glowing element)
  const coreGeo = new THREE.SphereGeometry(0.015, 8, 8);
  const core = new THREE.Mesh(coreGeo, gunGlowMat);
  core.position.set(0, 0.02, -0.15);
  weaponGroup.add(core);

  // Side accent lines
  const lineGeo = new THREE.BoxGeometry(0.002, 0.02, 0.25);
  const lineLeft = new THREE.Mesh(lineGeo, gunAccentMat);
  lineLeft.position.set(-0.042, 0, -0.05);
  weaponGroup.add(lineLeft);

  const lineRight = new THREE.Mesh(lineGeo, gunAccentMat);
  lineRight.position.set(0.042, 0, -0.05);
  weaponGroup.add(lineRight);

  // Position weapon for FPS view
  weaponGroup.position.set(0.3, -0.35, -0.6);
  weaponGroup.rotation.y = 0.02;

  return weaponGroup;
}
