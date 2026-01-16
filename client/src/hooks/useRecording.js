// Custom hook for video recording - combines MediaRecorder and playback

import { useRef, useEffect } from 'react';
import { useMediaRecorder } from './useMediaRecorder';

export const useRecording = (stream, onStatusChange, onVideoSaved) => {
  const playbackRef = useRef(null);
  const previewRef = useRef(null);

  const {
    isRecording,
    recordedBlob,
    recordedVideoId,
    startRecording,
    stopRecording,
  } = useMediaRecorder(stream, onStatusChange, onVideoSaved);

  useEffect(() => {
    if (recordedBlob && playbackRef.current) {
      playbackRef.current.src = URL.createObjectURL(recordedBlob);
      if (previewRef.current) {
        previewRef.current.style.display = 'none';
      }
      playbackRef.current.style.display = 'block';
    }
  }, [recordedBlob]);

  const resetRecording = () => {
    if (playbackRef.current) {
      playbackRef.current.style.display = 'none';
      playbackRef.current.src = '';
    }
    if (previewRef.current && stream) {
      previewRef.current.style.display = 'block';
    }
  };

  return {
    isRecording,
    recordedBlob,
    recordedVideoId,
    playbackRef,
    previewRef,
    startRecording,
    stopRecording,
    resetRecording,
  };
};
