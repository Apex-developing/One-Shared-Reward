import * as THREE from 'three';
import type { SceneMaterials } from '@/components/3d/Core/Materials';
import { createHexCornerNodes } from '@/components/3d/Geometry/DecorativeDetails';
import { createHexGeometry } from '@/components/3d/Geometry/HexGeometry';
import { createHexRingGeometry } from '@/components/3d/Geometry/RingGeometry';

/**
 * Central RewardHub structure.
 * Composed of independent movable layers (lower base, outer ring, illuminated core,
 * and separable upper canopy) so charging and opening animations never rebuild meshes.
 */
export class RewardHub {
  public readonly group: THREE.Group;
  private readonly lowerGroup: THREE.Group;
  private readonly upperCanopyGroup: THREE.Group;
  private readonly outerRingMesh: THREE.Mesh;
  private readonly coreMesh: THREE.Mesh;

  private readonly coreMaterial: THREE.MeshStandardMaterial;
  private readonly ringAccentMaterial: THREE.MeshStandardMaterial;
  private readonly ownGeometries: THREE.BufferGeometry[] = [];

  private chargeLevel = 0;
  private openProgress = 0;

  constructor(materials: SceneMaterials) {
    this.group = new THREE.Group();
    this.group.name = 'RewardHub';

    this.lowerGroup = new THREE.Group();
    this.lowerGroup.name = 'RewardHub-Lower';
    this.upperCanopyGroup = new THREE.Group();
    this.upperCanopyGroup.name = 'RewardHub-UpperCanopy';

    this.coreMaterial = materials.hubCore.clone();
    this.ringAccentMaterial = materials.emissiveSecondary.clone();
    this.ringAccentMaterial.emissiveIntensity = 0.45;

    // 1. Wide hexagonal foundation
    const baseGeo = createHexGeometry({
      radius: 1.55,
      depth: 0.28,
      bevelSize: 0.05,
      bevelThickness: 0.04,
      bevelSegments: 2,
    });
    this.ownGeometries.push(baseGeo);
    const baseMesh = new THREE.Mesh(baseGeo, materials.metallicBase);
    this.lowerGroup.add(baseMesh);

    // 2. Outer protective ring (rotates slowly on Y)
    const outerRingGeo = createHexRingGeometry({
      innerRadius: 1.24,
      outerRadius: 1.48,
      depth: 0.1,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
    this.ownGeometries.push(outerRingGeo);
    this.outerRingMesh = new THREE.Mesh(outerRingGeo, this.ringAccentMaterial);
    this.outerRingMesh.position.y = 0.2;
    this.lowerGroup.add(this.outerRingMesh);

    // 3. Inner illuminated chamber floor
    const chamberGeo = createHexGeometry({
      radius: 1.05,
      depth: 0.14,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
    this.ownGeometries.push(chamberGeo);
    const chamberMesh = new THREE.Mesh(chamberGeo, materials.matteSlate);
    chamberMesh.position.y = 0.2;
    this.lowerGroup.add(chamberMesh);

    // 4. Central illuminated core (faceted procedural octahedron/hex prism)
    const coreGeo = new THREE.OctahedronGeometry(0.46, 0);
    coreGeo.computeVertexNormals();
    this.ownGeometries.push(coreGeo);
    this.coreMesh = new THREE.Mesh(coreGeo, this.coreMaterial);
    this.coreMesh.position.y = 0.52;
    this.lowerGroup.add(this.coreMesh);

    // 5. Corner nodes around outer base
    const nodes = createHexCornerNodes({
      radius: 1.38,
      yOffset: 0.24,
      nodeRadius: 0.055,
      nodeHeight: 0.08,
      material: materials.metallicRaised,
    });
    this.ownGeometries.push(nodes.geometry);
    this.lowerGroup.add(nodes.mesh);

    // 6. Separable upper canopy layers (lift and slightly expand on HUB_OPENING)
    const upperCapRingGeo = createHexRingGeometry({
      innerRadius: 0.56,
      outerRadius: 1.02,
      depth: 0.12,
      bevelSize: 0.025,
      bevelThickness: 0.02,
    });
    this.ownGeometries.push(upperCapRingGeo);
    const upperCapRing = new THREE.Mesh(upperCapRingGeo, materials.metallicRaised);
    upperCapRing.position.y = 0.44;
    this.upperCanopyGroup.add(upperCapRing);

    const upperCrownGeo = createHexGeometry({
      radius: 0.62,
      depth: 0.09,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
    this.ownGeometries.push(upperCrownGeo);
    const upperCrown = new THREE.Mesh(upperCrownGeo, materials.metallicBase);
    upperCrown.position.y = 0.54;
    this.upperCanopyGroup.add(upperCrown);

    this.group.add(this.lowerGroup);
    this.group.add(this.upperCanopyGroup);
  }

  public setChargeLevel(level: number): void {
    this.chargeLevel = THREE.MathUtils.clamp(level, 0, 1);
  }

  public setOpenProgress(progress: number): void {
    this.openProgress = THREE.MathUtils.clamp(progress, 0, 1);
  }

  public getCoreWorldPosition(out: THREE.Vector3): THREE.Vector3 {
    return this.coreMesh.getWorldPosition(out);
  }

  public update(elapsedSeconds: number, reducedMotion = false): void {
    const pulse = reducedMotion ? 0 : Math.sin(elapsedSeconds * 2.1) * 0.14;
    const baseEmissive = 0.55 + this.chargeLevel * 1.15 + this.openProgress * 0.45;
    this.coreMaterial.emissiveIntensity = Math.max(0.35, baseEmissive + pulse);

    this.ringAccentMaterial.emissiveIntensity =
      0.38 + this.chargeLevel * 0.65 + (reducedMotion ? 0 : Math.sin(elapsedSeconds * 1.4) * 0.08);

    // Restrained mechanical separation of upper canopy
    this.upperCanopyGroup.position.y = this.openProgress * 0.62;
    const canopyScale = 1 + this.openProgress * 0.08;
    this.upperCanopyGroup.scale.set(canopyScale, 1, canopyScale);
    this.upperCanopyGroup.rotation.y = this.openProgress * (Math.PI / 6);

    if (!reducedMotion) {
      this.outerRingMesh.rotation.y = Math.sin(elapsedSeconds * 0.35) * 0.12;
      this.coreMesh.rotation.y = elapsedSeconds * 0.45;
      this.coreMesh.position.y =
        0.52 + this.openProgress * 0.18 + Math.sin(elapsedSeconds * 1.8) * 0.03;
    } else {
      this.coreMesh.position.y = 0.52 + this.openProgress * 0.18;
    }
  }

  public dispose(): void {
    for (const geo of this.ownGeometries) {
      geo.dispose();
    }
    this.coreMaterial.dispose();
    this.ringAccentMaterial.dispose();
  }
}
