// Validation utilities

export const isSecureContext = () => {
  if (typeof window === 'undefined') return false;
  
  const { protocol, hostname } = window.location || {};
  const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1';
  const isHttps = protocol === 'https:';
  const isSecure = window.isSecureContext !== false;
  
  return isSecure || isHttps || isLocalhost;
};

export const isNavigatorAvailable = () => {
  return typeof navigator !== 'undefined';
};

export const isMediaDevicesSupported = () => {
  return (
    navigator?.mediaDevices?.getUserMedia !== undefined ||
    navigator?.getUserMedia !== undefined ||
    navigator?.webkitGetUserMedia !== undefined ||
    navigator?.mozGetUserMedia !== undefined
  );
};
