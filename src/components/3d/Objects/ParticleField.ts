import * as THREE from 'three';
import { PALETTE_HEX } from '@/lib/tokens';

export interface ParticleFieldOptions {
  desktopCount?: number;
  mobileCount?: number;
  spreadRadius?: number;
  maxHeight?: number;
}

/**
 * Lightweight ambient particle field using a single THREE.Points draw call.
 * Supports mobile particle reduction and prefers-reduced-motion static mode.
 */
export class ParticleField {
  public readonly points: THREE.Points;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.PointsMaterial;
  private readonly positions: Float32Array;
  private readonly speeds: Float32Array;
  private readonly maxCount: number;
  private activeCount: number;
  private readonly maxHeight: number;

  constructor(options: ParticleFieldOptions = {}) {
    const { desktopCount = 84, mobileCount = 30, spreadRadius = 5.8, maxHeight = 3.2 } = options;

    this.maxCount = desktopCount;
    this.activeCount = mobileCount;
    this.maxHeight = maxHeight;

    this.positions = new Float32Array(this.maxCount * 3);
    this.speeds = new Float32Array(this.maxCount);

    for (let i = 0; i < this.maxCount; i++) {
      const angle = (i * 2.399963) % (Math.PI * 2); // golden angle distribution
      const radius = 1.1 + ((i * 0.6180339) % 1) * (spreadRadius - 1.1);
      this.positions[i * 3] = Math.cos(angle) * radius;
      this.positions[i * 3 + 1] = ((i * 0.37) % 1) * maxHeight - 0.3;
      this.positions[i * 3 + 2] = Math.sin(angle) * radius;
      this.speeds[i] = 0.08 + ((i * 0.19) % 0.14);
    }

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.geometry.setDrawRange(0, this.maxCount);

    this.material = new THREE.PointsMaterial({
      color: PALETTE_HEX.secondary,
      size: 0.055,
      transparent: true,
      opacity: 0.48,
      sizeAttenuation: true,
      depthWrite: false,
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.points.name = 'ParticleField';
  }

  public setMobileMode(isMobile: boolean, mobileCount = 30): void {
    this.activeCount = isMobile ? Math.min(mobileCount, this.maxCount) : this.maxCount;
    this.geometry.setDrawRange(0, this.activeCount);
    this.material.size = isMobile ? 0.065 : 0.055;
  }

  public update(deltaSeconds: number, reducedMotion = false): void {
    if (reducedMotion) return;

    const attr = this.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < this.activeCount; i++) {
      const idx = i * 3 + 1;
      const speed = this.speeds[i] ?? 0.1;
      let nextY = (this.positions[idx] ?? 0) + speed * deltaSeconds;
      if (nextY > this.maxHeight) {
        nextY = -0.3;
      }
      this.positions[idx] = nextY;
    }
    attr.needsUpdate = true;
  }

  public dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
  }
}
