import * as THREE from 'three';
import type { HexOrientation } from '@/components/3d/Geometry/HexGeometry';

/**
 * Generates procedural corner node markers placed at the 6 vertices of a hexagon
 * using one shared InstancedMesh so there is no per-node draw call bloat.
 */
export function createHexCornerNodes(options: {
  radius: number;
  yOffset: number;
  nodeRadius?: number;
  nodeHeight?: number;
  orientation?: HexOrientation;
  material: THREE.Material;
}): {
  mesh: THREE.InstancedMesh;
  geometry: THREE.BufferGeometry;
} {
  const {
    radius,
    yOffset,
    nodeRadius = 0.045,
    nodeHeight = 0.05,
    orientation = 'pointy',
    material,
  } = options;

  const geometry = new THREE.CylinderGeometry(nodeRadius * 0.85, nodeRadius, nodeHeight, 6);
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();

  const mesh = new THREE.InstancedMesh(geometry, material, 6);
  const matrix = new THREE.Matrix4();
  const angleOffset = orientation === 'pointy' ? Math.PI / 6 : 0;

  for (let i = 0; i < 6; i++) {
    const angle = angleOffset + (i * Math.PI) / 3;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    matrix.makeTranslation(x, yOffset, z);
    mesh.setMatrixAt(i, matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;

  return { mesh, geometry };
}
