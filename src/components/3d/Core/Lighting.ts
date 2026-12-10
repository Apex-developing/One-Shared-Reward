import * as THREE from 'three';
import { PALETTE_HEX } from '@/lib/tokens';

export interface SceneLightingHandle {
  group: THREE.Group;
  setMobileMode: (isMobile: boolean) => void;
  dispose: () => void;
}

/**
 * Centralized lighting rig: hemisphere fill, key directional light,
 * and two restrained colored point lights for metallic highlights.
 */
export function createSceneLighting(): SceneLightingHandle {
  const group = new THREE.Group();
  group.name = 'SceneLighting';

  const hemisphere = new THREE.HemisphereLight(
    PALETTE_HEX.textPrimary,
    PALETTE_HEX.background,
    1.15
  );
  group.add(hemisphere);

  const keyDirectional = new THREE.DirectionalLight(PALETTE_HEX.textPrimary, 1.85);
  keyDirectional.position.set(5, 9, 6);
  group.add(keyDirectional);

  const rimDirectional = new THREE.DirectionalLight(PALETTE_HEX.primary, 0.7);
  rimDirectional.position.set(-6, 4, -5);
  group.add(rimDirectional);

  const hubAccentPoint = new THREE.PointLight(PALETTE_HEX.secondary, 1.8, 12, 1.6);
  hubAccentPoint.position.set(0, 1.6, 0);
  group.add(hubAccentPoint);

  const goldAccentPoint = new THREE.PointLight(PALETTE_HEX.gold, 1.1, 10, 1.6);
  goldAccentPoint.position.set(2.4, 2.2, 2.2);
  group.add(goldAccentPoint);

  return {
    group,
    setMobileMode: (isMobile: boolean) => {
      // Keep lighting lighter on mobile by disabling secondary point lights
      rimDirectional.visible = !isMobile;
      goldAccentPoint.visible = !isMobile;
    },
    dispose: () => {
      hemisphere.dispose();
      keyDirectional.dispose();
      rimDirectional.dispose();
      hubAccentPoint.dispose();
      goldAccentPoint.dispose();
    },
  };
}
