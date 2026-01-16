// Custom hook for video upload

import { useState } from 'react';
import { uploadVideo } from '../utils/upload';

export const useUpload = (onStatusChange) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleUpload = async (blob, videoId) => {
    if (!blob || !videoId) return;

    setIsUploading(true);
    setUploadProgress(0);
    onStatusChange('Attempting upload...');

    try {
      await uploadVideo(blob, videoId, (progress) => {
        setUploadProgress(progress);
        onStatusChange(`Uploading... ${Math.round(progress)}%`);
      });

      onStatusChange('Upload successful! Video remains in local storage.');
      return { success: true };
    } catch (error) {
      onStatusChange(`Upload failed: ${error.message}. Video is still saved locally!`);
      setTimeout(() => {
        onStatusChange('Video remains in local storage. Check stored videos below.');
      }, 2000);
      return { success: false, error };
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return {
    isUploading,
    uploadProgress,
    handleUpload,
  };
};
