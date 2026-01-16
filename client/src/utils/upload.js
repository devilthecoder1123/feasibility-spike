// Upload utility functions

import { createFormData, uploadWithXHR } from './uploadHelpers';

export const uploadVideo = async (videoBlob, videoId, onProgress) => {
  try {
    const formData = createFormData(videoBlob, videoId);
    return await uploadWithXHR(formData, onProgress);
  } catch (error) {
    throw new Error(`Upload error: ${error.message}`);
  }
};
