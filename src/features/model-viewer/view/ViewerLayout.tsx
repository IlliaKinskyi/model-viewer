import type { ReactNode } from 'react';
import Dropzone from './Dropzone';
import Loader from './Loader';

type Props = {
  children: ReactNode;
  onDrop: (file: File) => void;
  loading: boolean;
  error: string | null;
  hasModel: boolean;
};

export default function ViewerLayout({ children, onDrop, loading, error, hasModel }: Props) {
  return (
    <div className='app'>
      <Dropzone onDropFile={onDrop} hasModel={hasModel} />

      {loading && <Loader />}

      {error && <div className='error'>{error}</div>}

      {hasModel && children}
    </div>
  );
}
