// Reusable camera preview component

import React from 'react';

const CameraPreview = ({ stream, previewRef }) => {
  return (
    <video
      ref={previewRef}
      autoPlay
      playsInline
      muted
      style={{ display: stream ? 'block' : 'none' }}
    />
  );
};

export default CameraPreview;
