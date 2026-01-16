// Main video recorder component - orchestrates camera, recording, and upload

import React from 'react';
import { useCamera } from '../hooks/useCamera';
import { useRecording } from '../hooks/useRecording';
import { useUpload } from '../hooks/useUpload';
import CameraPreview from './CameraPreview';
import VideoPlayback from './VideoPlayback';
import RecordingControls from './RecordingControls';

const VideoRecorder = ({ onStatusChange, onVideoSaved }) => {
  const { stream, cameraSupported, previewRef, startCamera, switchCamera, facingMode } = useCamera(onStatusChange);
  
  const {
    isRecording,
    recordedBlob,
    recordedVideoId,
    playbackRef,
    startRecording,
    stopRecording,
    resetRecording,
  } = useRecording(stream, onStatusChange, onVideoSaved);

  const { isUploading, uploadProgress, handleUpload } = useUpload(onStatusChange);

  const handleUploadClick = async () => {
    const result = await handleUpload(recordedBlob, recordedVideoId);
    if (result?.success) {
      resetRecording();
    }
  };

  return (
    <div className="video-recorder">
      <div className="video-section">
        <CameraPreview stream={stream} previewRef={previewRef} />
        <VideoPlayback blob={recordedBlob} playbackRef={playbackRef} />
      </div>
      <RecordingControls
        stream={stream}
        isRecording={isRecording}
        recordedBlob={recordedBlob}
        isUploading={isUploading}
        uploadProgress={uploadProgress}
        cameraSupported={cameraSupported}
        facingMode={facingMode}
        onStartCamera={startCamera}
        onSwitchCamera={switchCamera}
        onStartRecording={startRecording}
        onStopRecording={stopRecording}
        onUpload={handleUploadClick}
        onReset={resetRecording}
      />
    </div>
  );
};

export default VideoRecorder;
