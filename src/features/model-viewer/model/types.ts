import * as THREE from 'three';

export type ViewerScene = THREE.Group;

export type ViewerState = {
  scene: ViewerScene | null;
  loading: boolean;
  error: string | null;
};

export type UseModelViewerReturn = {
  scene: ViewerScene | null;
  loading: boolean;
  error: string | null;
  loadModel: (file: File) => Promise<void>;
  hasModel: boolean;
};
