import * as THREE from 'three';
import { getViewportTier, type ViewportTier } from '@/lib/breakpoints';

export interface SceneLayoutSpec {
  tier: ViewportTier;
  isMobile: boolean;
  cameraPosition: THREE.Vector3;
  cameraLookAt: THREE.Vector3;
  platformPositions: [THREE.Vector3, THREE.Vector3, THREE.Vector3];
  coinPositions: [THREE.Vector3, THREE.Vector3, THREE.Vector3, THREE.Vector3];
  maxDpr: number;
}

/**
 * Computes balanced non-overlapping positions and camera framing for desktop,
 * tablet, and mobile viewports without recreating scene objects.
 */
export function computeResponsiveSceneLayout(viewportWidth: number): SceneLayoutSpec {
  const tier = getViewportTier(viewportWidth);
  const isMobile = tier === 'mobile';

  if (isMobile) {
    return {
      tier,
      isMobile: true,
      cameraPosition: new THREE.Vector3(0, 7.3, 10.6),
      cameraLookAt: new THREE.Vector3(0, 0.55, 0.2),
      platformPositions: [
        new THREE.Vector3(-2.35, -0.1, 1.55),
        new THREE.Vector3(2.35, -0.1, 1.55),
        new THREE.Vector3(0, 0.05, -2.65),
      ],
      coinPositions: [
        new THREE.Vector3(-1.35, 2.15, 0.3),
        new THREE.Vector3(-0.45, 2.48, 0.1),
        new THREE.Vector3(0.45, 2.48, 0.1),
        new THREE.Vector3(1.35, 2.15, 0.3),
      ],
      maxDpr: 1.5,
    };
  }

  return {
    tier,
    isMobile: false,
    cameraPosition: new THREE.Vector3(0, 5.7, 9.1),
    cameraLookAt: new THREE.Vector3(0, 0.55, 0),
    platformPositions: [
      new THREE.Vector3(-3.35, -0.15, 1.55),
      new THREE.Vector3(3.35, -0.15, 1.55),
      new THREE.Vector3(0, 0.05, -2.9),
    ],
    coinPositions: [
      new THREE.Vector3(-1.75, 2.05, 0.45),
      new THREE.Vector3(-0.58, 2.42, 0.15),
      new THREE.Vector3(0.58, 2.42, 0.15),
      new THREE.Vector3(1.75, 2.05, 0.45),
    ],
    maxDpr: 2,
  };
}
