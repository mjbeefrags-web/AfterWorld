import * as THREE from 'three';

/** Original abstract "physical art" texture. No text, logos, faces, or protected artwork. */
export function makeCrewArtworkTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = '#16110d';
  ctx.fillRect(0, 0, size, size);

  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.72);
  grad.addColorStop(0, 'rgba(199,217,120,0.18)');
  grad.addColorStop(0.45, 'rgba(217,168,255,0.1)');
  grad.addColorStop(0.7, 'rgba(36,28,23,0.55)');
  grad.addColorStop(1, 'rgba(9,8,10,0.92)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.lineWidth = 2;
  for (let i = 1; i <= 9; i += 1) {
    ctx.strokeStyle = `rgba(224,138,76,${0.06 + (i % 3) * 0.02})`;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, i * (size / 22), 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(236,229,216,0.05)';
  ctx.lineWidth = 1;
  const step = size / 16;
  for (let i = 0; i <= size; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  let seed = 20261124;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  ctx.fillStyle = 'rgba(236,229,216,0.05)';
  for (let i = 0; i < 1400; i += 1) {
    ctx.fillRect(rand() * size, rand() * size, 1.2, 1.2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
