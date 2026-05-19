import { useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { UseModelViewerReturn } from './types';

export function useModelViewer(): UseModelViewerReturn {
  const [scene, setScene] = useState<THREE.Group | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadModel = async (file: File) => {
    setLoading(true);
    setError('');

    const loader = new GLTFLoader();
    const url = URL.createObjectURL(file);

    try {
      const gltf = await loader.loadAsync(url);
      setScene(gltf.scene);
    } catch (e) {
      setError('Invalid or corrupted model');
      console.error(e);
    } finally {
      URL.revokeObjectURL(url);
      setLoading(false);
    }
  };

  return {
    scene,
    loading,
    error,
    loadModel,
    hasModel: !!scene,
  };
}
