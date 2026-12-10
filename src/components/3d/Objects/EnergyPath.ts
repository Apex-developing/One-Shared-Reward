import * as THREE from 'three';
import { createFlowTubeGeometry } from '@/components/3d/Geometry/FlowGeometry';

const PULSE_COUNT_PER_PATH = 5;

/**
 * Luminous energy path connecting a PlatformHex to the central RewardHub,
 * with pooled InstancedMesh light pulses traveling along the spline curve.
 */
export class EnergyPath {
  public readonly group: THREE.Group;
  private curve: THREE.CatmullRomCurve3;
  private tubeGeometry: THREE.TubeGeometry;
  private readonly tubeMesh: THREE.Mesh;
  private readonly tubeMaterial: THREE.MeshBasicMaterial;

  private readonly pulseGeometry: THREE.SphereGeometry;
  private readonly pulseMaterial: THREE.MeshBasicMaterial;
  private readonly pulseMesh: THREE.InstancedMesh;

  private activeIntensity = 0;
  private readonly tempPoint = new THREE.Vector3();
  private readonly tempMatrix = new THREE.Matrix4();
  private readonly tempScale = new THREE.Vector3();
  private readonly tempQuat = new THREE.Quaternion();

  constructor(options: {
    start: THREE.Vector3;
    end: THREE.Vector3;
    color: number;
    arcHeight?: number;
  }) {
    this.group = new THREE.Group();
    this.group.name = 'EnergyPath';

    const { curve, geometry } = createFlowTubeGeometry({
      start: options.start,
      end: options.end,
      arcHeight: options.arcHeight ?? 0.42,
    });
    this.curve = curve;
    this.tubeGeometry = geometry;

    this.tubeMaterial = new THREE.MeshBasicMaterial({
      color: options.color,
      transparent: true,
      opacity: 0.24,
    });

    this.tubeMesh = new THREE.Mesh(this.tubeGeometry, this.tubeMaterial);
    this.group.add(this.tubeMesh);

    // Pooled light pulses (InstancedMesh — never created/deleted per frame)
    this.pulseGeometry = new THREE.SphereGeometry(0.055, 8, 8);
    this.pulseMaterial = new THREE.MeshBasicMaterial({
      color: 0xf5f6fc,
      transparent: true,
      opacity: 0,
    });
    this.pulseMesh = new THREE.InstancedMesh(
      this.pulseGeometry,
      this.pulseMaterial,
      PULSE_COUNT_PER_PATH
    );
    this.group.add(this.pulseMesh);
  }

  public setEndpoints(start: THREE.Vector3, end: THREE.Vector3, arcHeight = 0.42): void {
    const next = createFlowTubeGeometry({ start, end, arcHeight });
    this.tubeGeometry.dispose();
    this.curve = next.curve;
    this.tubeGeometry = next.geometry;
    this.tubeMesh.geometry = this.tubeGeometry;
  }

  public setIntensity(intensity: number): void {
    this.activeIntensity = THREE.MathUtils.clamp(intensity, 0, 1);
    this.tubeMaterial.opacity = 0.2 + this.activeIntensity * 0.55;
    this.pulseMaterial.opacity = this.activeIntensity * 0.92;
  }

  public update(elapsedSeconds: number, phaseOffset: number, reducedMotion = false): void {
    if (reducedMotion || this.activeIntensity <= 0.02) {
      this.pulseMesh.visible = false;
      return;
    }

    this.pulseMesh.visible = true;
    const speed = 0.34;

    for (let i = 0; i < PULSE_COUNT_PER_PATH; i++) {
      const t = (elapsedSeconds * speed + phaseOffset + i / PULSE_COUNT_PER_PATH) % 1;
      this.curve.getPointAt(t, this.tempPoint);
      const scale = (0.65 + Math.sin(t * Math.PI) * 0.55) * (0.5 + this.activeIntensity * 0.5);
      this.tempScale.set(scale, scale, scale);
      this.tempMatrix.compose(this.tempPoint, this.tempQuat, this.tempScale);
      this.pulseMesh.setMatrixAt(i, this.tempMatrix);
    }
    this.pulseMesh.instanceMatrix.needsUpdate = true;
  }

  public dispose(): void {
    this.tubeGeometry.dispose();
    this.tubeMaterial.dispose();
    this.pulseGeometry.dispose();
    this.pulseMaterial.dispose();
  }
}
