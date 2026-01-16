// Reusable video item component

import React from 'react';
import { formatDate, formatSize } from '../utils/formatters';

const VideoItem = ({ video, uploadingId, onRetryUpload, onDelete }) => {
  const blobURL = URL.createObjectURL(video.blob);

  return (
    <div className="video-item">
      <div className="video-item-info">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <strong>#{video.id}</strong>
          {video.uploaded && (
            <span style={{ 
              background: 'var(--bg-primary)', 
              color: 'var(--text-secondary)', 
              padding: '2px 8px', 
              borderRadius: '4px',
              fontSize: '11px',
              fontWeight: '400',
              border: '1px solid var(--border)'
            }}>
              Uploaded
            </span>
          )}
        </div>
        <div style={{ fontSize: '12px', opacity: 0.8 }}>
          {formatDate(video.timestamp)}
        </div>
        <div style={{ fontSize: '12px', opacity: 0.8 }}>
          {formatSize(video.size)} • {video.type}
        </div>
      </div>
      <video controls src={blobURL} />
      <div className="video-item-actions">
        <button
          className="btn btn-success"
          onClick={() => onRetryUpload(video)}
          disabled={uploadingId === video.id}
        >
          {uploadingId === video.id ? 'Uploading...' : 'Retry Upload'}
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => onDelete(video.id)}
          disabled={uploadingId === video.id}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default VideoItem;
