// IndexedDB operations

import { initDB } from './dbConnection';
import { STORE_NAME } from '../constants';

export const saveVideo = async (blob) => {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const videoData = {
      blob: blob,
      timestamp: Date.now(),
      size: blob.size,
      type: blob.type,
      uploaded: false,
    };
    const request = store.add(videoData);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const getAllVideos = async () => {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const index = store.index('timestamp');
    const request = index.openCursor(null, 'prev');
    const videos = [];

    request.onsuccess = (event) => {
      const cursor = event.target.result;
      if (cursor) {
        videos.push({ id: cursor.key, ...cursor.value });
        cursor.continue();
      } else {
        resolve(videos);
      }
    };

    request.onerror = () => reject(request.error);
  });
};

export const deleteVideo = async (id) => {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

