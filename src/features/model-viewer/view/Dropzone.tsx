import { useDropzone } from 'react-dropzone';

type Props = {
  onDropFile: (file: File) => void;
  hasModel: boolean;
};

export default function Dropzone({ onDropFile, hasModel }: Props) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,

    accept: {
      'model/gltf-binary': ['.glb'],
      'model/gltf+json': ['.gltf'],
    },

    onDrop: (files) => {
      if (!files.length) {
        return;
      }

      onDropFile(files[0]);
    },
  });

  const dropzoneClass = [
    'dropzone',
    hasModel ? 'dropzone--small' : 'dropzone--fullscreen',
    isDragActive ? 'is-active' : '',
  ].join(' ');

  return (
    <div {...getRootProps()} className={dropzoneClass}>
      <input {...getInputProps()} />

      <div className='dropzone-message'>
        {isDragActive
          ? 'Відпустіть файл для завантаження'
          : 'Перетягніть сюди 3D модель (.glb / .gltf)'}
      </div>
    </div>
  );
}
