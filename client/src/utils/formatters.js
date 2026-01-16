// Formatting utilities

export const formatDate = (timestamp) => {
  return new Date(timestamp).toLocaleString();
};

export const formatSize = (bytes) => {
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
};

export const formatProgress = (progress) => {
  return Math.round(progress);
};
