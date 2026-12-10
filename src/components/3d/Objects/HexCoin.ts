import * as THREE from 'three';
import type { SceneMaterials } from '@/components/3d/Core/Materials';
import { createHexGeometry } from '@/components/3d/Geometry/HexGeometry';
import { createHexRingGeometry } from '@/components/3d/Geometry/RingGeometry';

export type HexCoinVariantId = 'contribution' | 'first-prize' | 'second-prize' | 'third-prize';

export interface HexCoinDescriptor {
  id: HexCoinVariantId;
  label: string;
  shareLabel: string;
  description: string;
  accentHex: string;
}

export const HEX_COIN_DESCRIPTORS: HexCoinDescriptor[] = [
  {
    id: 'contribution',
    label: 'Contribution Rewards',
    shareLabel: '95% of Reward Pool',
    description:
      'Distributed proportionally across participating games based on validated gameplay Reward Points.',
    accentHex: '#5CCDBB',
  },
  {
    id: 'first-prize',
    label: 'First Prize',
    shareLabel: '2.5% of Reward Pool',
    description:
      'Top seasonal Lucky Rewards tier. Claimable within 7 calendar days; rolls over if unclaimed.',
    accentHex: '#E5BB70',
  },
  {
    id: 'second-prize',
    label: 'Second Prize',
    shareLabel: '1.5% of Reward Pool',
    description:
      'Second seasonal Lucky Rewards tier funded directly from the 5% Lucky Rewards allocation.',
    accentHex: '#C2CDE0',
  },
  {
    id: 'third-prize',
    label: 'Third Prize',
    shareLabel: '1.0% of Reward Pool',
    description:
      'Third seasonal Lucky Rewards tier rounding out the 5% seasonal random prize allocation.',
    accentHex: '#C98B5B',
  },
];

/**
 * Shared procedural geometries reused across all four HexCoin instances.
 */
export interface SharedCoinGeometries {
  body: THREE.BufferGeometry;
  rim: THREE.BufferGeometry;
  medallion: THREE.BufferGeometry;
  dispose: () => void;
}

export function createSharedCoinGeometries(radius = 0.42, thickness = 0.1): SharedCoinGeometries {
  const body = createHexGeometry({
    radius,
    depth: thickness,
    bevelSize: 0.025,
    bevelThickness: 0.02,
    bevelSegments: 2,
    orientation: 'flat',
    horizontal: false,
  });

  const rim = createHexRingGeometry({
    innerRadius: radius * 0.72,
    outerRadius: radius * 0.94,
    depth: thickness * 1.18,
    bevelSize: 0.015,
    bevelThickness: 0.015,
    orientation: 'flat',
    horizontal: false,
  });

  const medallion = createHexGeometry({
    radius: radius * 0.42,
    depth: thickness * 1.32,
    bevelSize: 0.012,
    bevelThickness: 0.012,
    bevelSegments: 1,
    orientation: 'pointy',
    horizontal: false,
  });

  return {
    body,
    rim,
    medallion,
    dispose: () => {
      body.dispose();
      rim.dispose();
      medallion.dispose();
    },
  };
}

/**
 * Procedural HexCoin representing one of the four reward tiers.
 * Uses shared geometries and variant-specific material clones.
 */
export class HexCoin {
  public readonly id: HexCoinVariantId;
  public readonly descriptor: HexCoinDescriptor;
  public readonly group: THREE.Group;
  public readonly hitMeshes: THREE.Object3D[] = [];

  private readonly faceMaterial: THREE.MeshStandardMaterial;
  private readonly rimMaterial: THREE.MeshStandardMaterial;
  private readonly startPosition = new THREE.Vector3(0, 0.55, 0);
  private readonly targetPosition = new THREE.Vector3();

  private emergenceProgress = 0;
  private hovered = false;
  private selected = false;

  constructor(
    descriptor: HexCoinDescriptor,
    sharedGeometries: SharedCoinGeometries,
    materials: SceneMaterials
  ) {
    this.id = descriptor.id;
    this.descriptor = descriptor;

    this.group = new THREE.Group();
    this.group.name = `HexCoin-${descriptor.id}`;

    const template = this.selectBaseMaterial(descriptor.id, materials);
    this.faceMaterial = template.clone();
    this.rimMaterial = materials.metallicRaised.clone();
    this.rimMaterial.emissive.copy(this.faceMaterial.color);
    this.rimMaterial.emissiveIntensity = 0.2;

    const bodyMesh = new THREE.Mesh(sharedGeometries.body, this.faceMaterial);
    bodyMesh.userData.coinId = descriptor.id;
    this.group.add(bodyMesh);
    this.hitMeshes.push(bodyMesh);

    const rimMesh = new THREE.Mesh(sharedGeometries.rim, this.rimMaterial);
    rimMesh.userData.coinId = descriptor.id;
    this.group.add(rimMesh);
    this.hitMeshes.push(rimMesh);

    const medallionMesh = new THREE.Mesh(sharedGeometries.medallion, this.faceMaterial);
    medallionMesh.userData.coinId = descriptor.id;
    this.group.add(medallionMesh);
    this.hitMeshes.push(medallionMesh);

    this.group.visible = false;
    this.group.scale.setScalar(0.01);
  }

  private selectBaseMaterial(
    id: HexCoinVariantId,
    materials: SceneMaterials
  ): THREE.MeshStandardMaterial {
    switch (id) {
      case 'first-prize':
        return materials.goldReward;
      case 'second-prize':
        return materials.silverReward;
      case 'third-prize':
        return materials.bronzeReward;
      case 'contribution':
      default:
        return materials.contributionReward;
    }
  }

  public setTargetPosition(pos: THREE.Vector3): void {
    this.targetPosition.copy(pos);
  }

  public setEmergenceProgress(progress: number): void {
    this.emergenceProgress = THREE.MathUtils.clamp(progress, 0, 1);
    this.group.visible = this.emergenceProgress > 0.01;
  }

  public setHovered(hovered: boolean): void {
    this.hovered = hovered;
  }

  public setSelected(selected: boolean): void {
    this.selected = selected;
  }

  public update(elapsedSeconds: number, indexOffset: number, reducedMotion = false): void {
    if (this.emergenceProgress <= 0.01) {
      this.group.visible = false;
      return;
    }

    this.group.visible = true;
    const eased = 1 - Math.pow(1 - this.emergenceProgress, 3);

    this.group.position.lerpVectors(this.startPosition, this.targetPosition, eased);

    if (!reducedMotion) {
      const floatY = Math.sin(elapsedSeconds * 1.6 + indexOffset * 1.3) * 0.06 * eased;
      this.group.position.y += floatY;
      this.group.rotation.y = Math.sin(elapsedSeconds * 0.9 + indexOffset) * 0.35;
    } else {
      this.group.rotation.y = 0;
    }

    const highlightScale = this.selected ? 1.16 : this.hovered ? 1.1 : 1;
    this.group.scale.setScalar(Math.max(0.01, eased * highlightScale));

    this.rimMaterial.emissiveIntensity = this.selected ? 0.75 : this.hovered ? 0.55 : 0.22;
  }

  public getWorldPosition(out: THREE.Vector3): THREE.Vector3 {
    return this.group.getWorldPosition(out);
  }

  public dispose(): void {
    this.faceMaterial.dispose();
    this.rimMaterial.dispose();
  }
}
