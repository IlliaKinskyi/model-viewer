import ViewerLayout from './features/model-viewer/view/ViewerLayout';
import ViewerCanvas from './features/model-viewer/three/ViewerCanvas';
import { useModelViewer } from './features/model-viewer/model/useModelViewer';

export default function App() {
  const { scene, loading, error, loadModel, hasModel } = useModelViewer();

  return (
    <ViewerLayout onDrop={loadModel} loading={loading} error={error} hasModel={hasModel}>
      {hasModel && <ViewerCanvas scene={scene} />}
    </ViewerLayout>
  );
}
