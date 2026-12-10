import * as THREE from 'three';
import type { HexCoinVariantId } from '@/components/3d/Objects/HexCoin';

export interface InteractionHit {
  type: 'platform' | 'coin' | 'none';
  id: string | null;
}

export interface InteractionManagerOptions {
  domElement: HTMLElement;
  camera: THREE.Camera;
  targets: THREE.Object3D[];
  onHover?: (hit: InteractionHit) => void;
  onSelect?: (hit: InteractionHit) => void;
  onPointerParallax?: (nx: number, ny: number) => void;
}

/**
 * Separates pointer raycasting and hit mapping from 3D rendering logic.
 * Never interferes with touch scrolling on mobile viewports.
 */
export class InteractionManager {
  private readonly domElement: HTMLElement;
  private readonly camera: THREE.Camera;
  private readonly targets: THREE.Object3D[];
  private readonly onHover?: (hit: InteractionHit) => void;
  private readonly onSelect?: (hit: InteractionHit) => void;
  private readonly onPointerParallax?: (nx: number, ny: number) => void;

  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();
  private lastHoverKey = 'none:';

  constructor(options: InteractionManagerOptions) {
    this.domElement = options.domElement;
    this.camera = options.camera;
    this.targets = options.targets;
    this.onHover = options.onHover;
    this.onSelect = options.onSelect;
    this.onPointerParallax = options.onPointerParallax;

    this.domElement.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    this.domElement.addEventListener('pointerleave', this.handlePointerLeave, { passive: true });
    this.domElement.addEventListener('click', this.handleClick);
  }

  private resolveHit(clientX: number, clientY: number): InteractionHit {
    const rect = this.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return { type: 'none', id: null };
    }

    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.onPointerParallax?.(nx, ny);

    this.pointerNdc.set(nx, ny);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    const intersections = this.raycaster.intersectObjects(this.targets, false);
    const first = intersections[0];
    if (!first) {
      return { type: 'none', id: null };
    }

    const coinId = first.object.userData.coinId as HexCoinVariantId | undefined;
    if (coinId) {
      return { type: 'coin', id: coinId };
    }

    const platformId = first.object.userData.platformId as string | undefined;
    if (platformId) {
      return { type: 'platform', id: platformId };
    }

    return { type: 'none', id: null };
  }

  private handlePointerMove = (event: PointerEvent): void => {
    const hit = this.resolveHit(event.clientX, event.clientY);
    const key = `${hit.type}:${hit.id ?? ''}`;
    if (key !== this.lastHoverKey) {
      this.lastHoverKey = key;
      this.domElement.style.cursor = hit.type === 'none' ? 'default' : 'pointer';
      this.onHover?.(hit);
    }
  };

  private handlePointerLeave = (): void => {
    this.onPointerParallax?.(0, 0);
    if (this.lastHoverKey !== 'none:') {
      this.lastHoverKey = 'none:';
      this.domElement.style.cursor = 'default';
      this.onHover?.({ type: 'none', id: null });
    }
  };

  private handleClick = (event: MouseEvent): void => {
    const hit = this.resolveHit(event.clientX, event.clientY);
    if (hit.type !== 'none') {
      this.onSelect?.(hit);
    }
  };

  public dispose(): void {
    this.domElement.removeEventListener('pointermove', this.handlePointerMove);
    this.domElement.removeEventListener('pointerleave', this.handlePointerLeave);
    this.domElement.removeEventListener('click', this.handleClick);
    this.domElement.style.cursor = 'default';
  }
}
