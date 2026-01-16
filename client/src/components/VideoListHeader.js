// Reusable video list header component

import React from 'react';

const VideoListHeader = ({ loading, onRefresh }) => {
  return (
    <>
      <h2>Stored Videos</h2>
      <p style={{ 
        fontSize: '13px', 
        color: 'var(--text-secondary)', 
        marginBottom: '16px',
        fontStyle: 'italic'
      }}>
        Videos persist after refresh or browser close
      </p>
      <button
        className="btn btn-secondary"
        onClick={onRefresh}
        disabled={loading}
      >
        {loading ? 'Loading...' : 'Refresh List'}
      </button>
    </>
  );
};

export default VideoListHeader;
