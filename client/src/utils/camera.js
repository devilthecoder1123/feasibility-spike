// Camera utility functions

export const getUserMediaSafe = (constraints) => {
  if (typeof navigator === 'undefined') {
    throw new Error('Navigator is not available');
  }

  // Modern API (preferred)
  if (navigator.mediaDevices?.getUserMedia) {
    return navigator.mediaDevices.getUserMedia(constraints);
  }

  // Legacy API fallback
  const getUserMediaLegacy =
    navigator.getUserMedia ||
    navigator.webkitGetUserMedia ||
    navigator.mozGetUserMedia ||
    navigator.msGetUserMedia;

  if (getUserMediaLegacy) {
    return new Promise((resolve, reject) => {
      getUserMediaLegacy.call(navigator, constraints, resolve, reject);
    });
  }

  throw new Error('getUserMedia is not supported in this browser');
};

export const getCameraConstraints = (preferBack = true) => {
  if (preferBack) {
    return {
      video: { facingMode: 'environment' },
      audio: true,
    };
  }
  return {
    video: { facingMode: 'user' },
    audio: true,
  };
};

export const getSupportedMimeType = () => {
  const types = [
    'video/webm;codecs=vp8,opus',
    'video/mp4',
    'video/webm',
  ];

  for (const type of types) {
    if (MediaRecorder.isTypeSupported(type)) {
      return type;
    }
  }

  return ''; // Let browser decide
};
