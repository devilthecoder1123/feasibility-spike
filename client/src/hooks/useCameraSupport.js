// Custom hook for camera support checking

import { useState, useEffect } from 'react';
import { isSecureContext, isNavigatorAvailable, isMediaDevicesSupported } from '../utils/validators';
import { getHttpsRequiredMessage } from '../utils/errorMessages';

export const useCameraSupport = (onStatusChange) => {
  const [cameraSupported, setCameraSupported] = useState(true);

  useEffect(() => {
    if (!isNavigatorAvailable()) {
      setCameraSupported(false);
      onStatusChange('Error: Navigator not available. Are you using a browser?');
      return;
    }

    if (!isSecureContext()) {
      setCameraSupported(false);
      onStatusChange(getHttpsRequiredMessage());
      return;
    }

    if (!isMediaDevicesSupported()) {
      setCameraSupported(false);
      onStatusChange('Camera API not supported. Please use a modern browser.');
      return;
    }

    setCameraSupported(true);
  }, [onStatusChange]);

  return cameraSupported;
};
