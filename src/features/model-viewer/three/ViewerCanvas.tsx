import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, View } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import Scene from './Scene';
import type { ViewerScene } from '../model/types';

type Props = {
  scene: ViewerScene | null;
};

export default function ViewerCanvas({ scene }: Props) {
  const containerRef = useRef<HTMLDivElement>(null!);
  const left = useRef<HTMLDivElement>(null!);
  const right = useRef<HTMLDivElement>(null!);

  return (
    <div
      ref={containerRef}
      className='viewer-root'
      style={{ position: 'relative', width: '100%', flex: 1, minHeight: 0 }}>
      <div className='split'>
        <div ref={left} className='viewport' />
        <div ref={right} className='viewport' />
      </div>

      <Canvas className='canvas' eventSource={containerRef}>
        <color attach='background' args={['#1e1e1e']} />

        <PerspectiveCamera makeDefault position={[0, 1, 5]} />

        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} />

        <OrbitControls />

        <View track={left}>
          <Suspense fallback={null}>
            <ambientLight intensity={1.2} />
            <directionalLight position={[5, 5, 5]} />
            <Scene scene={scene} wireframe />
          </Suspense>
        </View>

        <View track={right}>
          <Suspense fallback={null}>
            <ambientLight intensity={1.2} />
            <directionalLight position={[5, 5, 5]} />
            <Scene scene={scene} />
          </Suspense>
        </View>
      </Canvas>
    </div>
  );
}
