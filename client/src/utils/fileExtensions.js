// File extension utilities

export const getFileExtension = (mimeType) => {
  const mimeMap = {
    'video/webm': 'webm',
    'video/mp4': 'mp4',
    'video/quicktime': 'mov',
  };
  return mimeMap[mimeType] || 'webm';
};
