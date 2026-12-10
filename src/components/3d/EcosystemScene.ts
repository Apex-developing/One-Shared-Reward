import * as THREE from 'three';
import { type EcosystemAnimationState } from '@/components/3d/Animations/EcosystemStateMachine';
import { EcosystemTimeline } from '@/components/3d/Animations/EcosystemTimeline';
import { createSceneLighting, type SceneLightingHandle } from '@/components/3d/Core/Lighting';
import { createSceneMaterials, type SceneMaterials } from '@/components/3d/Core/Materials';
import { isWebGLAvailable, SceneManager } from '@/components/3d/Core/SceneManager';
import { EnergyPath } from '@/components/3d/Objects/EnergyPath';
import {
  createSharedCoinGeometries,
  HEX_COIN_DESCRIPTORS,
  HexCoin,
  type HexCoinVariantId,
  type SharedCoinGeometries,
} from '@/components/3d/Objects/HexCoin';
import { ParticleField } from '@/components/3d/Objects/ParticleField';
import { PlatformHex } from '@/components/3d/Objects/PlatformHex';
import { RewardHub } from '@/components/3d/Objects/RewardHub';
import { InteractionManager } from '@/components/3d/Systems/InteractionManager';
import { computeResponsiveSceneLayout } from '@/components/3d/Systems/ResponsiveScene';
import { GAMING_PLATFORMS } from '@/content/platforms';
import { PALETTE_HEX } from '@/lib/tokens';

export interface ProjectedLabelPoint {
  id: string;
  label: string;
  sublabel?: string;
  xPercent: number;
  yPercent: number;
  visible: boolean;
}

export interface EcosystemSceneCallbacks {
  onStateChange?: (state: EcosystemAnimationState) => void;
  onPlatformSelect?: (platformId: string | null) => void;
  onCoinSelect?: (coinId: HexCoinVariantId | null) => void;
  onLabelsUpdate?: (platforms: ProjectedLabelPoint[], coins: ProjectedLabelPoint[]) => void;
  onFallback?: (reason: string) => void;
}

const ACCENT_BY_KEY = {
  primary: PALETTE_HEX.primary,
  secondary: PALETTE_HEX.secondary,
  gold: PALETTE_HEX.gold,
} as const;

/**
 * Primary interactive 3D ecosystem visualization:
 * 3 PlatformHexes -> Luminous EnergyPaths -> Central RewardHub -> 4 HexCoins.
 */
export class EcosystemScene {
  private readonly callbacks: EcosystemSceneCallbacks;

  private readonly sceneManager: SceneManager;
  private readonly lighting: SceneLightingHandle;
  private readonly materials: SceneMaterials;
  private readonly sharedCoinGeometries: SharedCoinGeometries;
  private readonly rewardHub: RewardHub;
  private readonly platforms: PlatformHex[] = [];
  private readonly energyPaths: EnergyPath[] = [];
  private readonly coins: HexCoin[] = [];
  private readonly particleField: ParticleField;
  private readonly timeline: EcosystemTimeline;
  private readonly interactionManager: InteractionManager;

  private selectedPlatformId: string | null = null;
  private hoveredPlatformId: string | null = null;
  private selectedCoinId: HexCoinVariantId | null = null;
  private hoveredCoinId: HexCoinVariantId | null = null;
  private reducedMotion = false;

  private readonly tempVec = new THREE.Vector3();
  private lastProjectedSignature = '';

  constructor(container: HTMLElement, callbacks: EcosystemSceneCallbacks = {}) {
    this.callbacks = callbacks;

    if (!isWebGLAvailable()) {
      throw new Error('WebGL unavailable');
    }

    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.sceneManager = new SceneManager({
      container,
      onUpdate: (delta, elapsed) => this.update(delta, elapsed),
      onResize: () => this.applyResponsiveLayout(),
      onContextLost: () => this.callbacks.onFallback?.('WebGL context lost'),
    });

    this.materials = createSceneMaterials();
    this.lighting = createSceneLighting();
    this.sceneManager.scene.add(this.lighting.group);

    this.rewardHub = new RewardHub(this.materials);
    this.sceneManager.scene.add(this.rewardHub.group);

    const layout = computeResponsiveSceneLayout(window.innerWidth);
    const platformEntries = GAMING_PLATFORMS.slice(0, 3);
    const hubTarget = new THREE.Vector3(0, 0.25, 0);

    platformEntries.forEach((platform, idx) => {
      const pos = layout.platformPositions[idx] ?? new THREE.Vector3();
      const accentHex = ACCENT_BY_KEY[platform.accent];

      const hex = new PlatformHex(
        {
          id: platform.id,
          label: platform.name,
          radius: 1.08,
          accentColor: accentHex,
          position: pos,
        },
        this.materials
      );
      this.platforms.push(hex);
      this.sceneManager.scene.add(hex.group);

      const path = new EnergyPath({
        start: pos.clone().add(new THREE.Vector3(0, 0.22, 0)),
        end: hubTarget,
        color: accentHex,
      });
      this.energyPaths.push(path);
      this.sceneManager.scene.add(path.group);
    });

    this.sharedCoinGeometries = createSharedCoinGeometries();
    HEX_COIN_DESCRIPTORS.forEach((descriptor, idx) => {
      const coin = new HexCoin(descriptor, this.sharedCoinGeometries, this.materials);
      coin.setTargetPosition(layout.coinPositions[idx] ?? new THREE.Vector3(0, 2, 0));
      this.coins.push(coin);
      this.sceneManager.scene.add(coin.group);
    });

    this.particleField = new ParticleField();
    this.sceneManager.scene.add(this.particleField.points);

    const hitTargets = [
      ...this.platforms.flatMap((p) => p.hitMeshes),
      ...this.coins.flatMap((c) => c.hitMeshes),
    ];

    this.interactionManager = new InteractionManager({
      domElement: this.sceneManager.renderer.domElement,
      camera: this.sceneManager.cameraController.camera,
      targets: hitTargets,
      onPointerParallax: (nx, ny) => {
        this.sceneManager.cameraController.setPointerNormalized(nx, ny);
      },
      onHover: (hit) => {
        this.hoveredPlatformId = hit.type === 'platform' ? hit.id : null;
        this.hoveredCoinId = hit.type === 'coin' ? (hit.id as HexCoinVariantId) : null;
        this.syncPlatformAndCoinStates();
      },
      onSelect: (hit) => {
        if (hit.type === 'platform') {
          this.selectPlatform(hit.id);
        } else if (hit.type === 'coin') {
          this.selectCoin(hit.id as HexCoinVariantId);
        }
      },
    });

    this.timeline = new EcosystemTimeline({
      onStateChange: (state) => {
        this.callbacks.onStateChange?.(state);
        this.syncPlatformAndCoinStates();
      },
      onUpdate: (targets) => {
        this.platforms.forEach((platform, idx) => {
          platform.setActivationFactor(targets.platformActivation[idx] ?? 0);
        });
        this.energyPaths.forEach((path) => {
          path.setIntensity(targets.flowIntensity);
        });
        this.rewardHub.setChargeLevel(targets.hubCharge);
        this.rewardHub.setOpenProgress(targets.hubOpen);
        this.coins.forEach((coin, idx) => {
          coin.setEmergenceProgress(targets.coinEmergence[idx] ?? 0);
        });
      },
    });

    this.applyResponsiveLayout();

    if (this.reducedMotion) {
      this.timeline.showFinalReducedMotionState();
      this.update(0.016, 0);
      this.sceneManager.renderSingleFrame();
    } else {
      this.sceneManager.start();
      this.timeline.start();
    }
  }

  public selectPlatform(platformId: string | null): void {
    this.selectedPlatformId = platformId;
    if (platformId) {
      this.selectedCoinId = null;
      this.callbacks.onCoinSelect?.(null);
    }
    this.syncPlatformAndCoinStates();
    this.callbacks.onPlatformSelect?.(platformId);
    if (this.reducedMotion) {
      this.update(0.016, 0);
      this.sceneManager.renderSingleFrame();
    }
  }

  public selectCoin(coinId: HexCoinVariantId | null): void {
    this.selectedCoinId = coinId;
    if (coinId) {
      this.selectedPlatformId = null;
      this.callbacks.onPlatformSelect?.(null);
    }
    this.syncPlatformAndCoinStates();
    this.callbacks.onCoinSelect?.(coinId);
    if (this.reducedMotion) {
      this.update(0.016, 0);
      this.sceneManager.renderSingleFrame();
    }
  }

  public replay(): void {
    if (this.reducedMotion) {
      this.timeline.showFinalReducedMotionState();
      this.update(0.016, 0);
      this.sceneManager.renderSingleFrame();
      return;
    }
    this.timeline.replay();
  }

  private syncPlatformAndCoinStates(): void {
    const state = this.timeline.stateMachine.getState();
    const isFlowConnected =
      state === 'REVENUE_FLOW' ||
      state === 'HUB_CHARGING' ||
      state === 'HUB_OPENING' ||
      state === 'COIN_EMERGENCE' ||
      state === 'REWARDS_DISPLAYED';

    for (const platform of this.platforms) {
      if (platform.id === this.selectedPlatformId) {
        platform.setState('selected');
      } else if (platform.id === this.hoveredPlatformId) {
        platform.setState('hover');
      } else if (isFlowConnected) {
        platform.setState('connected');
      } else {
        platform.setState('idle');
      }
    }

    for (const coin of this.coins) {
      coin.setSelected(coin.id === this.selectedCoinId);
      coin.setHovered(coin.id === this.hoveredCoinId);
    }
  }

  private applyResponsiveLayout(): void {
    const layout = computeResponsiveSceneLayout(window.innerWidth);
    this.sceneManager.setMaxDpr(layout.maxDpr);
    this.sceneManager.cameraController.setBasePosition(
      layout.cameraPosition.x,
      layout.cameraPosition.y,
      layout.cameraPosition.z
    );
    this.sceneManager.cameraController.setLookAt(
      layout.cameraLookAt.x,
      layout.cameraLookAt.y,
      layout.cameraLookAt.z
    );
    this.sceneManager.cameraController.setParallaxEnabled(!layout.isMobile && !this.reducedMotion);

    this.lighting.setMobileMode(layout.isMobile);
    this.particleField.setMobileMode(layout.isMobile);

    const hubTarget = new THREE.Vector3(0, 0.25, 0);
    this.platforms.forEach((platform, idx) => {
      const pos = layout.platformPositions[idx];
      if (pos) {
        platform.setPosition(pos);
        this.energyPaths[idx]?.setEndpoints(
          pos.clone().add(new THREE.Vector3(0, 0.22, 0)),
          hubTarget
        );
      }
    });

    this.coins.forEach((coin, idx) => {
      const pos = layout.coinPositions[idx];
      if (pos) {
        coin.setTargetPosition(pos);
      }
    });

    this.projectOverlayLabels();
  }

  private update(deltaSeconds: number, elapsedSeconds: number): void {
    this.platforms.forEach((platform, idx) => {
      platform.update(deltaSeconds, elapsedSeconds, idx);
    });
    this.energyPaths.forEach((path, idx) => {
      path.update(elapsedSeconds, idx * 0.28, this.reducedMotion);
    });
    this.rewardHub.update(elapsedSeconds, this.reducedMotion);
    this.coins.forEach((coin, idx) => {
      coin.update(elapsedSeconds, idx, this.reducedMotion);
    });
    this.particleField.update(deltaSeconds, this.reducedMotion);

    this.projectOverlayLabels();
  }

  private projectOverlayLabels(): void {
    if (!this.callbacks.onLabelsUpdate) return;
    const camera = this.sceneManager.cameraController.camera;
    camera.updateMatrixWorld();

    const platformLabels: ProjectedLabelPoint[] = this.platforms.map((platform) => {
      platform.getLabelAnchorWorldPosition(this.tempVec);
      this.tempVec.project(camera);
      const xPercent = (this.tempVec.x * 0.5 + 0.5) * 100;
      const yPercent = (-this.tempVec.y * 0.5 + 0.5) * 100;
      return {
        id: platform.id,
        label: platform.label,
        xPercent: Math.round(xPercent * 10) / 10,
        yPercent: Math.round(yPercent * 10) / 10,
        visible: this.tempVec.z < 1,
      };
    });

    const coinLabels: ProjectedLabelPoint[] = this.coins.map((coin) => {
      coin.getWorldPosition(this.tempVec);
      this.tempVec.y += 0.56;
      this.tempVec.project(camera);
      const xPercent = (this.tempVec.x * 0.5 + 0.5) * 100;
      const yPercent = (-this.tempVec.y * 0.5 + 0.5) * 100;
      return {
        id: coin.id,
        label: coin.descriptor.label,
        sublabel: coin.descriptor.shareLabel,
        xPercent: Math.round(xPercent * 10) / 10,
        yPercent: Math.round(yPercent * 10) / 10,
        visible: coin.group.visible && this.tempVec.z < 1,
      };
    });

    const sig = JSON.stringify([platformLabels, coinLabels]);
    if (sig !== this.lastProjectedSignature) {
      this.lastProjectedSignature = sig;
      this.callbacks.onLabelsUpdate(platformLabels, coinLabels);
    }
  }

  public dispose(): void {
    this.timeline.dispose();
    this.interactionManager.dispose();
    this.sceneManager.dispose();

    for (const platform of this.platforms) platform.dispose();
    for (const path of this.energyPaths) path.dispose();
    for (const coin of this.coins) coin.dispose();

    this.rewardHub.dispose();
    this.particleField.dispose();
    this.sharedCoinGeometries.dispose();
    this.lighting.dispose();
    this.materials.dispose();
  }
}
