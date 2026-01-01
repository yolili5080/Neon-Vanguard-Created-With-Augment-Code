import * as THREE from 'three';

// Creates detailed 3D robot enemy model
export function createEnemyModel(): THREE.Group {
  const enemyGroup = new THREE.Group();

  // Materials
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a2e,
    roughness: 0.3,
    metalness: 0.8,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xff0040,
    roughness: 0.2,
    metalness: 0.5,
    emissive: 0xff0040,
    emissiveIntensity: 0.5,
  });

  const eyeMat = new THREE.MeshBasicMaterial({
    color: 0xff0040,
  });

  const glowMat = new THREE.MeshBasicMaterial({
    color: 0xff0040,
    transparent: true,
    opacity: 0.6,
  });

  // Torso - main body
  const torsoGeo = new THREE.BoxGeometry(0.8, 1.0, 0.5);
  const torso = new THREE.Mesh(torsoGeo, bodyMat);
  torso.position.y = 1.2;
  torso.castShadow = true;
  enemyGroup.add(torso);

  // Chest plate
  const chestGeo = new THREE.BoxGeometry(0.7, 0.6, 0.15);
  const chest = new THREE.Mesh(chestGeo, bodyMat);
  chest.position.set(0, 1.3, 0.3);
  enemyGroup.add(chest);

  // Energy core on chest
  const coreGeo = new THREE.OctahedronGeometry(0.12, 0);
  const core = new THREE.Mesh(coreGeo, accentMat);
  core.position.set(0, 1.3, 0.45);
  enemyGroup.add(core);

  // Core glow
  const coreGlowGeo = new THREE.SphereGeometry(0.18, 8, 8);
  const coreGlow = new THREE.Mesh(coreGlowGeo, glowMat);
  coreGlow.position.set(0, 1.3, 0.45);
  enemyGroup.add(coreGlow);

  // Head
  const headGeo = new THREE.BoxGeometry(0.45, 0.35, 0.4);
  const head = new THREE.Mesh(headGeo, bodyMat);
  head.position.y = 1.95;
  enemyGroup.add(head);

  // Visor/Eye
  const visorGeo = new THREE.BoxGeometry(0.35, 0.1, 0.05);
  const visor = new THREE.Mesh(visorGeo, eyeMat);
  visor.position.set(0, 1.95, 0.22);
  enemyGroup.add(visor);

  // Eye glow effect
  const visorGlowGeo = new THREE.BoxGeometry(0.4, 0.15, 0.02);
  const visorGlow = new THREE.Mesh(visorGlowGeo, glowMat);
  visorGlow.position.set(0, 1.95, 0.25);
  enemyGroup.add(visorGlow);

  // Antenna
  const antennaGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8);
  const antenna = new THREE.Mesh(antennaGeo, bodyMat);
  antenna.position.set(0.15, 2.2, 0);
  enemyGroup.add(antenna);

  const antennaTipGeo = new THREE.SphereGeometry(0.04, 8, 8);
  const antennaTip = new THREE.Mesh(antennaTipGeo, accentMat);
  antennaTip.position.set(0.15, 2.32, 0);
  enemyGroup.add(antennaTip);

  // Shoulders
  const shoulderGeo = new THREE.SphereGeometry(0.2, 8, 8);
  const leftShoulder = new THREE.Mesh(shoulderGeo, bodyMat);
  leftShoulder.position.set(-0.55, 1.5, 0);
  leftShoulder.scale.set(1, 0.8, 0.8);
  enemyGroup.add(leftShoulder);

  const rightShoulder = new THREE.Mesh(shoulderGeo, bodyMat);
  rightShoulder.position.set(0.55, 1.5, 0);
  rightShoulder.scale.set(1, 0.8, 0.8);
  enemyGroup.add(rightShoulder);

  // Arms
  const armGeo = new THREE.CapsuleGeometry(0.1, 0.5, 4, 8);
  const leftArm = new THREE.Mesh(armGeo, bodyMat);
  leftArm.position.set(-0.6, 1.0, 0);
  enemyGroup.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, bodyMat);
  rightArm.position.set(0.6, 1.0, 0);
  enemyGroup.add(rightArm);

  // Hands/Claws
  const clawGeo = new THREE.ConeGeometry(0.08, 0.2, 4);
  const leftClaw = new THREE.Mesh(clawGeo, accentMat);
  leftClaw.position.set(-0.6, 0.6, 0);
  leftClaw.rotation.z = Math.PI;
  enemyGroup.add(leftClaw);

  const rightClaw = new THREE.Mesh(clawGeo, accentMat);
  rightClaw.position.set(0.6, 0.6, 0);
  rightClaw.rotation.z = Math.PI;
  enemyGroup.add(rightClaw);

  // Legs
  const legGeo = new THREE.CapsuleGeometry(0.12, 0.5, 4, 8);
  const leftLeg = new THREE.Mesh(legGeo, bodyMat);
  leftLeg.position.set(-0.25, 0.35, 0);
  enemyGroup.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, bodyMat);
  rightLeg.position.set(0.25, 0.35, 0);
  enemyGroup.add(rightLeg);

  // Feet
  const footGeo = new THREE.BoxGeometry(0.18, 0.08, 0.3);
  const leftFoot = new THREE.Mesh(footGeo, bodyMat);
  leftFoot.position.set(-0.25, 0.04, 0.05);
  enemyGroup.add(leftFoot);

  const rightFoot = new THREE.Mesh(footGeo, bodyMat);
  rightFoot.position.set(0.25, 0.04, 0.05);
  enemyGroup.add(rightFoot);

  // Accent lights on body
  const lightGeo = new THREE.BoxGeometry(0.05, 0.3, 0.02);
  const lightLeft = new THREE.Mesh(lightGeo, accentMat);
  lightLeft.position.set(-0.35, 1.2, 0.28);
  enemyGroup.add(lightLeft);

  const lightRight = new THREE.Mesh(lightGeo, accentMat);
  lightRight.position.set(0.35, 1.2, 0.28);
  enemyGroup.add(lightRight);

  return enemyGroup;
}
