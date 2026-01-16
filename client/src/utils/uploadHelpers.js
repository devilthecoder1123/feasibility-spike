// Upload helper functions

import { getFileExtension } from './fileExtensions';
import { BASE_URL } from './apiConfig';

export const createFormData = (videoBlob, videoId) => {
  const formData = new FormData();
  formData.append('video', videoBlob, `video-${videoId}.${getFileExtension(videoBlob.type)}`);
  formData.append('videoId', videoId.toString());
  return formData;
};

export const uploadWithXHR = (formData, onProgress) => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    if (onProgress) {
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          onProgress((e.loaded / e.total) * 100);
        }
      });
    }

    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          resolve(JSON.parse(xhr.responseText));
        } catch {
          resolve({ success: true });
        }
      } else {
        try {
          const error = JSON.parse(xhr.responseText);
          reject(new Error(error.message || 'Upload failed'));
        } catch {
          reject(new Error(`Upload failed with status ${xhr.status}`));
        }
      }
    });

    xhr.addEventListener('error', () => reject(new Error('Network error during upload')));
    xhr.addEventListener('abort', () => reject(new Error('Upload aborted')));

    xhr.open('POST', `${BASE_URL}/upload`);
    xhr.send(formData);
  });
};

