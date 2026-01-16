// Custom hook for camera management - combines support check and stream

import { useCameraSupport } from './useCameraSupport';
import { useCameraStream } from './useCameraStream';

export const useCamera = (onStatusChange) => {
  const cameraSupported = useCameraSupport(onStatusChange);
  const { stream, previewRef, startCamera, switchCamera, facingMode } = useCameraStream(onStatusChange);

  return {
    stream,
    cameraSupported,
    previewRef,
    startCamera,
    switchCamera,
    facingMode,
  };
};
