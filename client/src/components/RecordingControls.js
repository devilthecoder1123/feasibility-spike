// Reusable recording controls component

import React from 'react';

const RecordingControls = ({
  stream,
  isRecording,
  recordedBlob,
  isUploading,
  uploadProgress,
  cameraSupported,
  facingMode,
  onStartCamera,
  onSwitchCamera,
  onStartRecording,
  onStopRecording,
  onUpload,
  onReset,
}) => {
  const isBackCamera = facingMode === 'environment';

  return (
    <>
      <div className="controls">
        <button
          className="btn btn-primary"
          onClick={onStartCamera}
          disabled={!!stream || !cameraSupported}
        >
          Start Camera
        </button>
        {stream && !isRecording && (
          <button
            className="btn btn-secondary"
            onClick={onSwitchCamera}
            disabled={isRecording}
            title={`Switch to ${isBackCamera ? 'Front' : 'Back'} Camera`}
          >
            {isBackCamera ? 'Front Camera' : 'Back Camera'}
          </button>
        )}
        <button
          className="btn btn-danger"
          onClick={onStartRecording}
          disabled={!stream || isRecording}
        >
          {isRecording ? (
            <>
              <span className="recording-indicator"></span>
              Recording...
            </>
          ) : (
            'Record'
          )}
        </button>
        <button
          className="btn btn-secondary"
          onClick={onStopRecording}
          disabled={!isRecording}
        >
          Stop
        </button>
        <button
          className="btn btn-success"
          onClick={onUpload}
          disabled={!recordedBlob || isUploading}
        >
          {isUploading ? `Uploading ${Math.round(uploadProgress)}%` : 'Upload'}
        </button>
        {recordedBlob && !isUploading && (
          <button className="btn btn-secondary" onClick={onReset}>
            Record Again
          </button>
        )}
      </div>
      {isUploading && (
        <div className="upload-progress" style={{ maxWidth: '100%', margin: '0 auto 16px' }}>
          <div
            className="upload-progress-bar"
            style={{ width: `${uploadProgress}%` }}
          />
        </div>
      )}
    </>
  );
};

export default RecordingControls;
