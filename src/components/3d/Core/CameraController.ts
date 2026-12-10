import * as THREE from 'three';

export interface CameraConfig {
  fov?: number;
  near?: number;
  far?: number;
  position?: THREE.Vector3;
  lookAt?: THREE.Vector3;
}

/**
 * Manages the perspective camera with restrained framing and optional subtle
 * pointer parallax (disabled on mobile and reduced-motion modes).
 */
export class CameraController {
  public readonly camera: THREE.PerspectiveCamera;
  private readonly basePosition: THREE.Vector3;
  private readonly lookAtTarget: THREE.Vector3;
  private targetOffsetX = 0;
  private targetOffsetY = 0;
  private currentOffsetX = 0;
  private currentOffsetY = 0;
  private parallaxEnabled = true;

  constructor(aspect: number, config: CameraConfig = {}) {
    const {
      fov = 42,
      near = 0.1,
      far = 100,
      position = new THREE.Vector3(0, 6.2, 9.4),
      lookAt = new THREE.Vector3(0, 0.35, 0),
    } = config;

    this.camera = new THREE.PerspectiveCamera(fov, Math.max(aspect, 0.1), near, far);
    this.basePosition = position.clone();
    this.lookAtTarget = lookAt.clone();
    this.camera.position.copy(this.basePosition);
    this.camera.lookAt(this.lookAtTarget);
  }

  public setBasePosition(x: number, y: number, z: number): void {
    this.basePosition.set(x, y, z);
    this.camera.position.set(x + this.currentOffsetX, y + this.currentOffsetY, z);
    this.camera.lookAt(this.lookAtTarget);
  }

  public setLookAt(x: number, y: number, z: number): void {
    this.lookAtTarget.set(x, y, z);
    this.camera.lookAt(this.lookAtTarget);
  }

  public setParallaxEnabled(enabled: boolean): void {
    this.parallaxEnabled = enabled;
    if (!enabled) {
      this.targetOffsetX = 0;
      this.targetOffsetY = 0;
    }
  }

  public setPointerNormalized(nx: number, ny: number): void {
    if (!this.parallaxEnabled) return;
    this.targetOffsetX = THREE.MathUtils.clamp(nx, -1, 1) * 0.45;
    this.targetOffsetY = THREE.MathUtils.clamp(ny, -1, 1) * 0.25;
  }

  public update(deltaSeconds: number): void {
    if (!this.parallaxEnabled && this.currentOffsetX === 0 && this.currentOffsetY === 0) {
      return;
    }

    const alpha = 1 - Math.exp(-4.5 * Math.min(deltaSeconds, 0.1));
    this.currentOffsetX += (this.targetOffsetX - this.currentOffsetX) * alpha;
    this.currentOffsetY += (this.targetOffsetY - this.currentOffsetY) * alpha;

    this.camera.position.set(
      this.basePosition.x + this.currentOffsetX,
      this.basePosition.y + this.currentOffsetY,
      this.basePosition.z
    );
    this.camera.lookAt(this.lookAtTarget);
  }

  public resize(width: number, height: number): void {
    if (height <= 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }
}
