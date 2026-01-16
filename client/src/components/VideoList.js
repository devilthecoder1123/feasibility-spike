// Main video list component

import React, { forwardRef } from 'react';
import { useVideoList } from '../hooks/useVideoList';
import VideoListHeader from './VideoListHeader';
import VideoItem from './VideoItem';

const VideoList = forwardRef(({ onStatusChange }, ref) => {
  const {
    videos,
    loading,
    uploadingId,
    loadVideos,
    handleRetryUpload,
    handleDelete,
  } = useVideoList(ref, onStatusChange);

  return (
    <div className="stored-videos">
      <VideoListHeader loading={loading} onRefresh={loadVideos} />
      {loading && videos.length === 0 ? (
        <div className="empty-state">Loading videos...</div>
      ) : videos.length === 0 ? (
        <div className="empty-state">No stored videos yet.</div>
      ) : (
        videos.map((video) => (
          <VideoItem
            key={video.id}
            video={video}
            uploadingId={uploadingId}
            onRetryUpload={handleRetryUpload}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  );
});

export default VideoList;
