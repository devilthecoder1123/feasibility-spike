// Error message utilities

export const getCameraErrorMessage = (error) => {
  if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
    return 'Camera permission denied. Please allow camera access in browser settings.';
  }

  if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
    return 'No camera found on this device.';
  }

  if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
    return 'Camera is already in use by another application.';
  }

  if (error.message?.includes('HTTPS') || error.message?.includes('secure')) {
    return error.message;
  }

  if (error.message?.includes('Navigator') || error.message?.includes('not supported')) {
    return error.message;
  }

  return error.message || 'Unable to access camera. Mobile browsers require HTTPS.';
};

export const getHttpsRequiredMessage = () => {
  return '⚠️ Camera requires HTTPS on mobile! Access via HTTPS (ngrok) or localhost. See QUICK_FIX_HTTPS.md';
};
