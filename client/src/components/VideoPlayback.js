import React from 'react';

const VideoPlayback = ({ blob, playbackRef }) => {
  if (!blob) return null;

  return (
    <video
      ref={playbackRef}
      controls
      style={{ display: 'block' }}
    />
  );
};

export default VideoPlayback;
