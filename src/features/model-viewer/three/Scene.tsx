import { useMemo } from 'react';

import * as THREE from 'three';

type Props = {
  scene: THREE.Group | null;

  wireframe?: boolean;
};

function createWireframeScene(original: THREE.Group) {
  const cloned = original.clone(true);

  cloned.traverse((object) => {
    if ((object as THREE.Mesh).isMesh) {
      const mesh = object as THREE.Mesh;

      if (Array.isArray(mesh.material)) {
        mesh.material = mesh.material.map((material) => {
          const clonedMaterial = material.clone();

          (clonedMaterial as THREE.MeshStandardMaterial).wireframe = true;

          return clonedMaterial;
        });
      } else {
        const clonedMaterial = mesh.material.clone();

        (clonedMaterial as THREE.MeshStandardMaterial).wireframe = true;

        mesh.material = clonedMaterial;
      }
    }
  });

  return cloned;
}

export default function Scene({ scene, wireframe }: Props) {
  const preparedScene = useMemo(() => {
    if (!scene) {
      return null;
    }

    if (wireframe) {
      return createWireframeScene(scene);
    }

    return scene.clone(true);
  }, [scene, wireframe]);

  if (!preparedScene) {
    return null;
  }

  return <primitive object={preparedScene} />;
}
