import * as THREE from 'three';

export interface FlowCurveOptions {
  start: THREE.Vector3;
  end: THREE.Vector3;
  arcHeight?: number;
  lateralOffset?: number;
}

export interface FlowTubeOptions extends FlowCurveOptions {
  tubularSegments?: number;
  radius?: number;
  radialSegments?: number;
}

/**
 * Generates a smooth quadratic-like CatmullRomCurve3 connecting a PlatformHex
 * to the central RewardHub.
 */
export function createFlowCurve(options: FlowCurveOptions): THREE.CatmullRomCurve3 {
  const { start, end, arcHeight = 0.45, lateralOffset = 0 } = options;

  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
  mid.y += arcHeight;

  if (lateralOffset !== 0) {
    const dir = new THREE.Vector3().subVectors(end, start).normalize();
    const perp = new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(lateralOffset);
    mid.add(perp);
  }

  const p1 = new THREE.Vector3().lerpVectors(start, mid, 0.55);
  const p2 = new THREE.Vector3().lerpVectors(mid, end, 0.45);

  return new THREE.CatmullRomCurve3([start.clone(), p1, mid, p2, end.clone()]);
}

/**
 * Generates a lightweight TubeGeometry along a FlowCurve.
 */
export function createFlowTubeGeometry(options: FlowTubeOptions): {
  curve: THREE.CatmullRomCurve3;
  geometry: THREE.TubeGeometry;
} {
  const { tubularSegments = 36, radius = 0.024, radialSegments = 6 } = options;
  const curve = createFlowCurve(options);
  const geometry = new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false);
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();

  return { curve, geometry };
}
