import * as THREE from 'three';

export type HexOrientation = 'pointy' | 'flat';

export interface HexGeometryOptions {
  radius: number;
  depth: number;
  bevelSize?: number;
  bevelThickness?: number;
  bevelSegments?: number;
  orientation?: HexOrientation;
  /** Lay the hexagon flat on the XZ plane (depth along +Y). Default: true */
  horizontal?: boolean;
}

export interface HexLayerConfig extends HexGeometryOptions {
  id: string;
  yOffset?: number;
  material: THREE.Material;
}

/**
 * Creates a 2D regular hexagon THREE.Shape centered at (0, 0).
 */
export function createHexShape(
  radius: number,
  orientation: HexOrientation = 'pointy'
): THREE.Shape {
  if (!Number.isFinite(radius) || radius <= 0) {
    throw new Error(`Invalid hex radius: ${radius}`);
  }

  const shape = new THREE.Shape();
  const angleOffset = orientation === 'pointy' ? Math.PI / 6 : 0;

  for (let i = 0; i < 6; i++) {
    const angle = angleOffset + (i * Math.PI) / 3;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) {
      shape.moveTo(x, y);
    } else {
      shape.lineTo(x, y);
    }
  }
  shape.closePath();

  return shape;
}

/**
 * Generates an extruded, optionally beveled hexagonal BufferGeometry.
 * Performs normal computation and bounding-box calculation.
 */
export function createHexGeometry(options: HexGeometryOptions): THREE.BufferGeometry {
  const {
    radius,
    depth,
    bevelSize = 0.04,
    bevelThickness = 0.03,
    bevelSegments = 2,
    orientation = 'pointy',
    horizontal = true,
  } = options;

  if (!Number.isFinite(depth) || depth <= 0) {
    throw new Error(`Invalid hex depth: ${depth}`);
  }
  if (!Number.isFinite(bevelSize) || bevelSize < 0) {
    throw new Error(`Invalid bevelSize: ${bevelSize}`);
  }

  const shape = createHexShape(radius, orientation);
  const bevelEnabled = bevelSize > 0 && bevelThickness > 0 && bevelSegments > 0;

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled,
    bevelSize: bevelEnabled ? bevelSize : 0,
    bevelThickness: bevelEnabled ? bevelThickness : 0,
    bevelSegments: bevelEnabled ? Math.min(bevelSegments, 4) : 1,
    curveSegments: 1,
  });

  // Center along extrusion axis before rotating to horizontal plane
  geometry.translate(0, 0, -depth / 2);

  if (horizontal) {
    geometry.rotateX(-Math.PI / 2);
  }

  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();

  return geometry;
}

/**
 * Builds a multi-layer hexagonal Group where each layer has independent
 * dimensions, vertical offset, and material while sharing disposal tracking.
 */
export function createLayeredHexGroup(layers: HexLayerConfig[]): {
  group: THREE.Group;
  geometries: THREE.BufferGeometry[];
} {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];

  for (const layer of layers) {
    const geometry = createHexGeometry(layer);
    geometries.push(geometry);

    const mesh = new THREE.Mesh(geometry, layer.material);
    mesh.name = layer.id;
    mesh.position.y = layer.yOffset ?? 0;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    group.add(mesh);
  }

  return { group, geometries };
}
