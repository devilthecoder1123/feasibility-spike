// Custom hook for video list management

import { useState, useEffect, useImperativeHandle } from 'react';
import { getAllVideos, deleteVideo } from '../utils/indexedDB';
import { uploadVideo } from '../utils/upload';

export const useVideoList = (ref, onStatusChange) => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploadingId, setUploadingId] = useState(null);

  const loadVideos = async () => {
    try {
      setLoading(true);
      const videoList = await getAllVideos();
      setVideos(videoList);
    } catch (error) {
      onStatusChange(`Error loading videos: ${error.message}`);
      console.error('Load error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVideos();
  }, []);

  useImperativeHandle(ref, () => ({
    refresh: loadVideos,
  }));

  const handleRetryUpload = async (video) => {
    setUploadingId(video.id);
    onStatusChange(`Retrying upload for video ID ${video.id}...`);

    try {
      await uploadVideo(video.blob, video.id, (progress) => {
        onStatusChange(`Uploading video ${video.id}... ${Math.round(progress)}%`);
      });
      onStatusChange(`Upload successful for video ID ${video.id}`);
    } catch (error) {
      onStatusChange(`Upload failed again. Video ID ${video.id} still safe in local storage!`);
    } finally {
      setUploadingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this video from local storage?')) {
      return;
    }

    try {
      await deleteVideo(id);
      onStatusChange(`Video ID ${id} deleted`);
      await loadVideos();
    } catch (error) {
      onStatusChange(`Error deleting video: ${error.message}`);
      console.error('Delete error:', error);
    }
  };

  return {
    videos,
    loading,
    uploadingId,
    loadVideos,
    handleRetryUpload,
    handleDelete,
  };
};
