import * as THREE from 'three';

// Creates procedural textures for the game environment
export function createTexture(type: 'grid' | 'crate' | 'wall' | 'metal'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  switch (type) {
    case 'grid':
      // Cyberpunk grid floor
      ctx.fillStyle = '#0a0a12';
      ctx.fillRect(0, 0, 512, 512);
      
      // Main grid lines
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.3;
      ctx.beginPath();
      for (let i = 0; i <= 512; i += 32) {
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 512);
        ctx.moveTo(0, i);
        ctx.lineTo(512, i);
      }
      ctx.stroke();

      // Accent lines
      ctx.strokeStyle = '#ff00ff';
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      for (let i = 0; i <= 512; i += 128) {
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 512);
        ctx.moveTo(0, i);
        ctx.lineTo(512, i);
      }
      ctx.stroke();
      
      // Add noise/grit
      ctx.globalAlpha = 1;
      for (let i = 0; i < 3000; i++) {
        ctx.fillStyle = `rgba(0, 255, 255, ${Math.random() * 0.05})`;
        ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
      }
      break;

    case 'crate':
      // Sci-fi crate
      const gradient = ctx.createLinearGradient(0, 0, 512, 512);
      gradient.addColorStop(0, '#1a1a2e');
      gradient.addColorStop(1, '#16213e');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 512, 512);
      
      // Border
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, 492, 492);
      
      // Inner panels
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.5;
      ctx.strokeRect(40, 40, 200, 200);
      ctx.strokeRect(272, 40, 200, 200);
      ctx.strokeRect(40, 272, 200, 200);
      ctx.strokeRect(272, 272, 200, 200);
      
      // Warning stripes
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = '#ff00ff';
      for (let i = 0; i < 10; i++) {
        ctx.fillRect(i * 52, 250, 26, 12);
      }
      break;

    case 'wall':
      // Tech wall panels
      ctx.fillStyle = '#0f0f1a';
      ctx.fillRect(0, 0, 512, 512);
      
      // Horizontal lines
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.2;
      for (let i = 0; i < 512; i += 16) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(512, i);
        ctx.stroke();
      }
      
      // Panel dividers
      ctx.strokeStyle = '#ff00ff';
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.4;
      ctx.strokeRect(20, 20, 472, 236);
      ctx.strokeRect(20, 276, 472, 216);
      
      // Accent glow spots
      ctx.globalAlpha = 0.8;
      const glowGradient = ctx.createRadialGradient(256, 128, 0, 256, 128, 100);
      glowGradient.addColorStop(0, 'rgba(0, 255, 255, 0.3)');
      glowGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = glowGradient;
      ctx.fillRect(156, 28, 200, 200);
      break;

    case 'metal':
      // Brushed metal
      ctx.fillStyle = '#1a1a24';
      ctx.fillRect(0, 0, 512, 512);
      
      // Brushed effect
      ctx.globalAlpha = 0.1;
      for (let i = 0; i < 512; i += 2) {
        ctx.strokeStyle = `rgba(100, 100, 120, ${Math.random()})`;
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(512, i);
        ctx.stroke();
      }
      
      // Edge highlights
      ctx.globalAlpha = 0.3;
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 2;
      ctx.strokeRect(5, 5, 502, 502);
      break;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
