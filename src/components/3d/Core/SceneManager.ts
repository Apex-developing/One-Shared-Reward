import * as THREE from 'three';
import { CameraController } from '@/components/3d/Core/CameraController';

export interface SceneManagerOptions {
  container: HTMLElement;
  onUpdate?: (deltaSeconds: number, elapsedSeconds: number) => void;
  onResize?: (width: number, height: number) => void;
  onContextLost?: () => void;
}

export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Manages WebGLRenderer, Scene, CameraController, visibility-based rendering,
 * ResizeObserver, and full resource cleanup.
 */
export class SceneManager {
  public readonly scene: THREE.Scene;
  public readonly renderer: THREE.WebGLRenderer;
  public readonly cameraController: CameraController;

  private readonly container: HTMLElement;
  private readonly onUpdate?: (deltaSeconds: number, elapsedSeconds: number) => void;
  private readonly onResize?: (width: number, height: number) => void;
  private readonly onContextLost?: () => void;

  private rafId: number | null = null;
  private isDisposed = false;
  private isInViewport = true;
  private isPageVisible = true;
  private lastTimestamp = 0;
  private elapsedSeconds = 0;
  private maxDpr = 2;

  private resizeObserver: ResizeObserver | null = null;
  private intersectionObserver: IntersectionObserver | null = null;

  constructor(options: SceneManagerOptions) {
    this.container = options.container;
    this.onUpdate = options.onUpdate;
    this.onResize = options.onResize;
    this.onContextLost = options.onContextLost;

    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);

    this.scene = new THREE.Scene();
    this.cameraController = new CameraController(width / height);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.maxDpr));
    this.renderer.setSize(width, height, false);

    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.setAttribute('aria-hidden', 'true');

    this.container.appendChild(this.renderer.domElement);

    this.bindLifecycle();
  }

  public setMaxDpr(dpr: number): void {
    this.maxDpr = Math.max(1, Math.min(dpr, 2));
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.maxDpr));
  }

  public renderSingleFrame(): void {
    if (this.isDisposed) return;
    this.renderer.render(this.scene, this.cameraController.camera);
  }

  public start(): void {
    if (this.isDisposed || this.rafId !== null) return;
    this.lastTimestamp = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  public stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private tick = (now: number): void => {
    if (this.isDisposed) return;

    if (!this.isInViewport || !this.isPageVisible) {
      this.rafId = null;
      return;
    }

    const deltaSeconds = Math.min((now - this.lastTimestamp) / 1000, 0.1);
    this.lastTimestamp = now;
    this.elapsedSeconds += deltaSeconds;

    this.cameraController.update(deltaSeconds);
    this.onUpdate?.(deltaSeconds, this.elapsedSeconds);
    this.renderer.render(this.scene, this.cameraController.camera);

    this.rafId = requestAnimationFrame(this.tick);
  };

  private updateRunningState(): void {
    if (this.isDisposed) return;
    if (this.isInViewport && this.isPageVisible) {
      if (this.rafId === null) {
        this.lastTimestamp = performance.now();
        this.rafId = requestAnimationFrame(this.tick);
      }
    } else {
      this.stop();
    }
  }

  private handleResize = (): void => {
    if (this.isDisposed) return;
    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);
    this.cameraController.resize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.maxDpr));
    this.renderer.setSize(width, height, false);
    this.onResize?.(width, height);
    this.renderSingleFrame();
  };

  private handleVisibilityChange = (): void => {
    this.isPageVisible = document.visibilityState !== 'hidden';
    this.updateRunningState();
  };

  private handleContextLost = (event: Event): void => {
    event.preventDefault();
    this.stop();
    this.onContextLost?.();
  };

  private bindLifecycle(): void {
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(this.handleResize);
      this.resizeObserver.observe(this.container);
    } else {
      window.addEventListener('resize', this.handleResize);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          this.isInViewport = entry.isIntersecting;
          this.updateRunningState();
        },
        { threshold: 0.05 }
      );
      this.intersectionObserver.observe(this.container);
    }

    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    this.renderer.domElement.addEventListener('webglcontextlost', this.handleContextLost);
  }

  public dispose(): void {
    if (this.isDisposed) return;
    this.isDisposed = true;
    this.stop();

    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    window.removeEventListener('resize', this.handleResize);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.handleContextLost);

    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
