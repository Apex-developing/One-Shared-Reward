import * as THREE from 'three';
import { PALETTE_HEX } from '@/lib/tokens';

export interface SceneMaterials {
  metallicBase: THREE.MeshStandardMaterial;
  metallicRaised: THREE.MeshStandardMaterial;
  matteSlate: THREE.MeshStandardMaterial;
  neutralDark: THREE.MeshStandardMaterial;
  emissivePrimary: THREE.MeshStandardMaterial;
  emissiveSecondary: THREE.MeshStandardMaterial;
  goldReward: THREE.MeshStandardMaterial;
  silverReward: THREE.MeshStandardMaterial;
  bronzeReward: THREE.MeshStandardMaterial;
  contributionReward: THREE.MeshStandardMaterial;
  hubCore: THREE.MeshStandardMaterial;
  dispose: () => void;
}

/**
 * Centralized procedural material library matching the approved design tokens.
 * Materials are shared across objects and disposed once on scene teardown.
 */
export function createSceneMaterials(): SceneMaterials {
  const metallicBase = new THREE.MeshStandardMaterial({
    color: PALETTE_HEX.surface,
    metalness: 0.68,
    roughness: 0.36,
  });

  const metallicRaised = new THREE.MeshStandardMaterial({
    color: PALETTE_HEX.surfaceRaised,
    metalness: 0.74,
    roughness: 0.28,
  });

  const matteSlate = new THREE.MeshStandardMaterial({
    color: PALETTE_HEX.backgroundAlt,
    metalness: 0.25,
    roughness: 0.72,
  });

  const neutralDark = new THREE.MeshStandardMaterial({
    color: PALETTE_HEX.background,
    metalness: 0.32,
    roughness: 0.62,
  });

  const emissivePrimary = new THREE.MeshStandardMaterial({
    color: PALETTE_HEX.primary,
    emissive: PALETTE_HEX.primary,
    emissiveIntensity: 0.65,
    metalness: 0.3,
    roughness: 0.35,
  });

  const emissiveSecondary = new THREE.MeshStandardMaterial({
    color: PALETTE_HEX.secondary,
    emissive: PALETTE_HEX.secondary,
    emissiveIntensity: 0.65,
    metalness: 0.3,
    roughness: 0.35,
  });

  const goldReward = new THREE.MeshStandardMaterial({
    color: PALETTE_HEX.gold,
    emissive: PALETTE_HEX.gold,
    emissiveIntensity: 0.22,
    metalness: 0.85,
    roughness: 0.22,
  });

  const silverReward = new THREE.MeshStandardMaterial({
    color: PALETTE_HEX.silver,
    emissive: PALETTE_HEX.silver,
    emissiveIntensity: 0.16,
    metalness: 0.84,
    roughness: 0.24,
  });

  const bronzeReward = new THREE.MeshStandardMaterial({
    color: 0xc98b5b,
    emissive: 0xc98b5b,
    emissiveIntensity: 0.18,
    metalness: 0.8,
    roughness: 0.28,
  });

  const contributionReward = new THREE.MeshStandardMaterial({
    color: PALETTE_HEX.secondary,
    emissive: PALETTE_HEX.primary,
    emissiveIntensity: 0.28,
    metalness: 0.76,
    roughness: 0.24,
  });

  const hubCore = new THREE.MeshStandardMaterial({
    color: PALETTE_HEX.secondary,
    emissive: PALETTE_HEX.primary,
    emissiveIntensity: 0.85,
    metalness: 0.35,
    roughness: 0.2,
  });

  const all = [
    metallicBase,
    metallicRaised,
    matteSlate,
    neutralDark,
    emissivePrimary,
    emissiveSecondary,
    goldReward,
    silverReward,
    bronzeReward,
    contributionReward,
    hubCore,
  ];

  return {
    metallicBase,
    metallicRaised,
    matteSlate,
    neutralDark,
    emissivePrimary,
    emissiveSecondary,
    goldReward,
    silverReward,
    bronzeReward,
    contributionReward,
    hubCore,
    dispose: () => {
      for (const material of all) {
        material.dispose();
      }
    },
  };
}
