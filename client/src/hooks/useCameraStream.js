// Custom hook for camera stream management

import { useState, useEffect, useRef } from 'react';
import { getUserMediaSafe, getCameraConstraints } from '../utils/camera';
import { getCameraErrorMessage } from '../utils/errorMessages';

export const useCameraStream = (onStatusChange) => {
  const [stream, setStream] = useState(null);
  const [facingMode, setFacingMode] = useState('environment'); // 'environment' = back, 'user' = front
  const previewRef = useRef(null);

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async (preferBack = true) => {
    try {
      onStatusChange('Requesting camera access...');
      const initialFacingMode = preferBack ? 'environment' : 'user';
      setFacingMode(initialFacingMode);
      let constraints = getCameraConstraints(preferBack);

      try {
        const mediaStream = await getUserMediaSafe(constraints);
        setStream(mediaStream);
        if (previewRef.current) {
          previewRef.current.srcObject = mediaStream;
        }
        onStatusChange('Camera ready');
      } catch (constraintError) {
        if (constraintError.name === 'OverconstrainedError' ||
            constraintError.name === 'ConstraintNotSatisfiedError') {
          onStatusChange('Trying with default camera settings...');
          constraints = getCameraConstraints(false);
          const mediaStream = await getUserMediaSafe(constraints);
          setStream(mediaStream);
          if (previewRef.current) {
            previewRef.current.srcObject = mediaStream;
          }
          onStatusChange('Camera ready');
        } else {
          throw constraintError;
        }
      }
    } catch (error) {
      const errorMessage = getCameraErrorMessage(error);
      onStatusChange(errorMessage);
      console.error('Camera error:', error);
    }
  };

  const switchCamera = async () => {
    if (!stream) return;

    try {
      onStatusChange('Switching camera...');
      
      // Stop current stream
      stream.getTracks().forEach(track => track.stop());
      
      // Switch facing mode
      const newFacingMode = facingMode === 'environment' ? 'user' : 'environment';
      setFacingMode(newFacingMode);
      
      // Get new stream
      const constraints = getCameraConstraints(newFacingMode === 'environment');
      const mediaStream = await getUserMediaSafe(constraints);
      
      setStream(mediaStream);
      if (previewRef.current) {
        previewRef.current.srcObject = mediaStream;
      }
      
      const cameraName = newFacingMode === 'environment' ? 'Back' : 'Front';
      onStatusChange(`${cameraName} camera active`);
    } catch (error) {
      const errorMessage = getCameraErrorMessage(error);
      onStatusChange(`Switch failed: ${errorMessage}`);
      console.error('Switch camera error:', error);
    }
  };

  return { stream, previewRef, startCamera, switchCamera, facingMode };
};
