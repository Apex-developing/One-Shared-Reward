import * as THREE from 'three';
import type { HexOrientation } from '@/components/3d/Geometry/HexGeometry';

export interface HexRingGeometryOptions {
  innerRadius: number;
  outerRadius: number;
  depth: number;
  bevelSize?: number;
  bevelThickness?: number;
  bevelSegments?: number;
  orientation?: HexOrientation;
  horizontal?: boolean;
}

/**
 * Creates a procedural hexagonal ring (outer hex with inner hex cutout)
 * reusable across PlatformHex borders and RewardHub concentric rings.
 */
export function createHexRingGeometry(options: HexRingGeometryOptions): THREE.BufferGeometry {
  const {
    innerRadius,
    outerRadius,
    depth,
    bevelSize = 0.02,
    bevelThickness = 0.02,
    bevelSegments = 2,
    orientation = 'pointy',
    horizontal = true,
  } = options;

  if (!Number.isFinite(innerRadius) || innerRadius <= 0) {
    throw new Error(`Invalid innerRadius: ${innerRadius}`);
  }
  if (!Number.isFinite(outerRadius) || outerRadius <= innerRadius) {
    throw new Error(
      `outerRadius (${outerRadius}) must be greater than innerRadius (${innerRadius})`
    );
  }
  if (!Number.isFinite(depth) || depth <= 0) {
    throw new Error(`Invalid ring depth: ${depth}`);
  }

  const angleOffset = orientation === 'pointy' ? Math.PI / 6 : 0;

  const outer = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = angleOffset + (i * Math.PI) / 3;
    const x = Math.cos(angle) * outerRadius;
    const y = Math.sin(angle) * outerRadius;
    if (i === 0) outer.moveTo(x, y);
    else outer.lineTo(x, y);
  }
  outer.closePath();

  // Inner hole wound in opposite direction
  const hole = new THREE.Path();
  for (let i = 5; i >= 0; i--) {
    const angle = angleOffset + (i * Math.PI) / 3;
    const x = Math.cos(angle) * innerRadius;
    const y = Math.sin(angle) * innerRadius;
    if (i === 5) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  hole.closePath();
  outer.holes.push(hole);

  const bevelEnabled = bevelSize > 0 && bevelThickness > 0 && bevelSegments > 0;
  const geometry = new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled,
    bevelSize: bevelEnabled ? bevelSize : 0,
    bevelThickness: bevelEnabled ? bevelThickness : 0,
    bevelSegments: bevelEnabled ? Math.min(bevelSegments, 3) : 1,
    curveSegments: 1,
  });

  geometry.translate(0, 0, -depth / 2);
  if (horizontal) {
    geometry.rotateX(-Math.PI / 2);
  }

  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();

  return geometry;
}
