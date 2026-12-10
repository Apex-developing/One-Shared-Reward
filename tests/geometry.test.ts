import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createHexCornerNodes } from '@/components/3d/Geometry/DecorativeDetails';
import { createFlowTubeGeometry } from '@/components/3d/Geometry/FlowGeometry';
import {
  createHexGeometry,
  createHexShape,
  createLayeredHexGroup,
} from '@/components/3d/Geometry/HexGeometry';
import { createHexRingGeometry } from '@/components/3d/Geometry/RingGeometry';

function assertValidGeometry(geometry: THREE.BufferGeometry): void {
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  expect(position).toBeDefined();
  expect(position.count).toBeGreaterThan(0);
  expect(normal).toBeDefined();
  expect(normal.count).toBe(position.count);

  for (let i = 0; i < normal.count; i++) {
    const nx = normal.getX(i);
    const ny = normal.getY(i);
    const nz = normal.getZ(i);
    expect(Number.isFinite(nx)).toBe(true);
    expect(Number.isFinite(ny)).toBe(true);
    expect(Number.isFinite(nz)).toBe(true);
    const len = Math.hypot(nx, ny, nz);
    expect(len).toBeGreaterThan(0.95);
    expect(len).toBeLessThan(1.05);
  }

  geometry.computeBoundingBox();
  expect(geometry.boundingBox).not.toBeNull();
}

describe('Procedural 3D Geometry Generators', () => {
  it('generates a valid 6-sided shape for both pointy and flat orientations', () => {
    const pointy = createHexShape(1, 'pointy');
    const flat = createHexShape(1, 'flat');
    expect(pointy.getPoints().length).toBeGreaterThanOrEqual(6);
    expect(flat.getPoints().length).toBeGreaterThanOrEqual(6);
    expect(() => createHexShape(0)).toThrow();
    expect(() => createHexShape(-2)).toThrow();
  });

  it('scales bounding box proportionally with radius and depth', () => {
    const small = createHexGeometry({ radius: 1, depth: 0.2, bevelSize: 0, bevelThickness: 0 });
    const large = createHexGeometry({ radius: 2, depth: 0.6, bevelSize: 0, bevelThickness: 0 });

    assertValidGeometry(small);
    assertValidGeometry(large);

    const smallSize = new THREE.Vector3();
    const largeSize = new THREE.Vector3();
    small.boundingBox!.getSize(smallSize);
    large.boundingBox!.getSize(largeSize);

    expect(largeSize.x).toBeCloseTo(smallSize.x * 2, 3);
    expect(largeSize.y).toBeCloseTo(0.6, 3);
    expect(smallSize.y).toBeCloseTo(0.2, 3);

    small.dispose();
    large.dispose();
  });

  it('applies bevel parameters cleanly without invalid normals', () => {
    const unbeveled = createHexGeometry({
      radius: 1.2,
      depth: 0.2,
      bevelSize: 0,
      bevelThickness: 0,
    });
    const beveled = createHexGeometry({
      radius: 1.2,
      depth: 0.2,
      bevelSize: 0.06,
      bevelThickness: 0.04,
      bevelSegments: 2,
    });

    assertValidGeometry(beveled);
    expect(beveled.getAttribute('position').count).toBeGreaterThan(
      unbeveled.getAttribute('position').count
    );

    const size = new THREE.Vector3();
    beveled.boundingBox!.getSize(size);
    expect(size.y).toBeCloseTo(0.2 + 0.08, 2);

    unbeveled.dispose();
    beveled.dispose();
  });

  it('composes layered hex groups with independent offsets and shared disposal', () => {
    const matA = new THREE.MeshBasicMaterial({ color: 0x182238 });
    const matB = new THREE.MeshBasicMaterial({ color: 0x8979ee });

    const { group, geometries } = createLayeredHexGroup([
      { id: 'base', radius: 1.4, depth: 0.2, yOffset: 0, material: matA },
      { id: 'top', radius: 1.0, depth: 0.12, yOffset: 0.16, material: matB },
    ]);

    expect(group.children).toHaveLength(2);
    expect(geometries).toHaveLength(2);
    for (const geo of geometries) {
      assertValidGeometry(geo);
      geo.dispose();
    }
    matA.dispose();
    matB.dispose();
  });

  it('creates valid hexagonal ring geometry and validates radii', () => {
    const ring = createHexRingGeometry({
      innerRadius: 0.8,
      outerRadius: 1.2,
      depth: 0.1,
    });
    assertValidGeometry(ring);
    ring.dispose();

    expect(() =>
      createHexRingGeometry({ innerRadius: 1.2, outerRadius: 1.0, depth: 0.1 })
    ).toThrow();
  });

  it('creates valid flow tube geometry and instanced decorative nodes', () => {
    const { curve, geometry } = createFlowTubeGeometry({
      start: new THREE.Vector3(-3, 0, 2),
      end: new THREE.Vector3(0, 0.2, 0),
    });
    expect(curve.getPoint(0).x).toBeCloseTo(-3, 3);
    expect(curve.getPoint(1).x).toBeCloseTo(0, 3);
    assertValidGeometry(geometry);
    geometry.dispose();

    const mat = new THREE.MeshBasicMaterial({ color: 0x5ccdbb });
    const nodes = createHexCornerNodes({ radius: 1.1, yOffset: 0.1, material: mat });
    expect(nodes.mesh.count).toBe(6);
    assertValidGeometry(nodes.geometry);
    nodes.geometry.dispose();
    mat.dispose();
  });
});
