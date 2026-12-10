import * as THREE from 'three';
import type { SceneMaterials } from '@/components/3d/Core/Materials';
import { createHexCornerNodes } from '@/components/3d/Geometry/DecorativeDetails';
import { createHexGeometry } from '@/components/3d/Geometry/HexGeometry';
import { createHexRingGeometry } from '@/components/3d/Geometry/RingGeometry';

export type PlatformVisualState = 'idle' | 'hover' | 'selected' | 'connected';

export interface PlatformHexConfig {
  id: string;
  label: string;
  radius: number;
  accentColor: number;
  position: THREE.Vector3;
}

/**
 * Procedural PlatformHex structure representing an independent gaming platform
 * housing multiple games and feeding value toward the Reward Hub.
 */
export class PlatformHex {
  public readonly id: string;
  public readonly label: string;
  public readonly group: THREE.Group;
  public readonly hitMeshes: THREE.Object3D[] = [];

  private readonly accentMaterial: THREE.MeshStandardMaterial;
  private readonly ownGeometries: THREE.BufferGeometry[] = [];
  private readonly basePosition: THREE.Vector3;

  private state: PlatformVisualState = 'idle';
  private activationFactor = 0;
  private targetElevation = 0;
  private currentElevation = 0;
  private targetEmissive = 0.28;
  private currentEmissive = 0.28;

  constructor(config: PlatformHexConfig, materials: SceneMaterials) {
    this.id = config.id;
    this.label = config.label;
    this.basePosition = config.position.clone();

    this.group = new THREE.Group();
    this.group.name = `PlatformHex-${config.id}`;
    this.group.position.copy(this.basePosition);

    // Per-platform accent material cloned from shared template so state changes
    // never mutate other platforms or rebuild geometry.
    this.accentMaterial = materials.emissivePrimary.clone();
    this.accentMaterial.color.setHex(config.accentColor);
    this.accentMaterial.emissive.setHex(config.accentColor);
    this.accentMaterial.emissiveIntensity = this.currentEmissive;

    const r = config.radius;

    // 1. Main beveled metallic base
    const baseGeo = createHexGeometry({
      radius: r,
      depth: 0.2,
      bevelSize: 0.04,
      bevelThickness: 0.03,
      bevelSegments: 2,
    });
    this.ownGeometries.push(baseGeo);
    const baseMesh = new THREE.Mesh(baseGeo, materials.metallicBase);
    baseMesh.userData.platformId = config.id;
    this.group.add(baseMesh);
    this.hitMeshes.push(baseMesh);

    // 2. Outer emissive border ring
    const outerRingGeo = createHexRingGeometry({
      innerRadius: r * 0.78,
      outerRadius: r * 0.94,
      depth: 0.06,
      bevelSize: 0.015,
      bevelThickness: 0.015,
    });
    this.ownGeometries.push(outerRingGeo);
    const outerRingMesh = new THREE.Mesh(outerRingGeo, this.accentMaterial);
    outerRingMesh.position.y = 0.13;
    outerRingMesh.userData.platformId = config.id;
    this.group.add(outerRingMesh);
    this.hitMeshes.push(outerRingMesh);

    // 3. Raised central platform
    const raisedGeo = createHexGeometry({
      radius: r * 0.68,
      depth: 0.12,
      bevelSize: 0.025,
      bevelThickness: 0.02,
      bevelSegments: 2,
    });
    this.ownGeometries.push(raisedGeo);
    const raisedMesh = new THREE.Mesh(raisedGeo, materials.metallicRaised);
    raisedMesh.position.y = 0.16;
    raisedMesh.userData.platformId = config.id;
    this.group.add(raisedMesh);
    this.hitMeshes.push(raisedMesh);

    // 4. Inner decorative ring
    const innerRingGeo = createHexRingGeometry({
      innerRadius: r * 0.34,
      outerRadius: r * 0.44,
      depth: 0.03,
      bevelSize: 0.008,
      bevelThickness: 0.008,
    });
    this.ownGeometries.push(innerRingGeo);
    const innerRingMesh = new THREE.Mesh(innerRingGeo, this.accentMaterial);
    innerRingMesh.position.y = 0.24;
    this.group.add(innerRingMesh);

    // 5. Procedural corner pins (InstancedMesh)
    const nodes = createHexCornerNodes({
      radius: r * 0.86,
      yOffset: 0.17,
      nodeRadius: 0.04,
      nodeHeight: 0.05,
      material: materials.metallicRaised,
    });
    this.ownGeometries.push(nodes.geometry);
    this.group.add(nodes.mesh);
  }

  public setPosition(pos: THREE.Vector3): void {
    this.basePosition.copy(pos);
    this.group.position.set(pos.x, pos.y + this.currentElevation, pos.z);
  }

  public getBasePosition(): THREE.Vector3 {
    return this.basePosition;
  }

  public setState(nextState: PlatformVisualState): void {
    if (this.state === nextState) return;
    this.state = nextState;
    this.recomputeTargets();
  }

  public getState(): PlatformVisualState {
    return this.state;
  }

  public setActivationFactor(factor: number): void {
    this.activationFactor = THREE.MathUtils.clamp(factor, 0, 1);
    this.recomputeTargets();
  }

  private recomputeTargets(): void {
    switch (this.state) {
      case 'selected':
        this.targetElevation = 0.22;
        this.targetEmissive = 1.15;
        break;
      case 'hover':
        this.targetElevation = 0.14;
        this.targetEmissive = 0.9;
        break;
      case 'connected':
        this.targetElevation = 0.06;
        this.targetEmissive = 0.72;
        break;
      case 'idle':
      default:
        this.targetElevation = 0;
        this.targetEmissive = 0.28 + this.activationFactor * 0.65;
        break;
    }
  }

  public update(deltaSeconds: number, elapsedSeconds: number, indexOffset: number): void {
    const alpha = 1 - Math.exp(-8 * Math.min(deltaSeconds, 0.1));
    this.currentElevation += (this.targetElevation - this.currentElevation) * alpha;
    this.currentEmissive += (this.targetEmissive - this.currentEmissive) * alpha;

    const bob = Math.sin(elapsedSeconds * 1.1 + indexOffset * 1.7) * 0.035;
    this.group.position.set(
      this.basePosition.x,
      this.basePosition.y + this.currentElevation + bob,
      this.basePosition.z
    );
    this.accentMaterial.emissiveIntensity = this.currentEmissive;
  }

  public getLabelAnchorWorldPosition(out: THREE.Vector3): THREE.Vector3 {
    out.set(0, 0.55, 0);
    return this.group.localToWorld(out);
  }

  public dispose(): void {
    for (const geo of this.ownGeometries) {
      geo.dispose();
    }
    this.accentMaterial.dispose();
  }
}
