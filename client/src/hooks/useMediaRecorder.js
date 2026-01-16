// Custom hook for MediaRecorder management

import { useRef, useState } from 'react';
import { getSupportedMimeType } from '../utils/camera';
import { saveVideo } from '../utils/indexedDB';

export const useMediaRecorder = (stream, onStatusChange, onVideoSaved) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [recordedVideoId, setRecordedVideoId] = useState(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);

  const startRecording = () => {
    if (!stream) return;

    recordedChunksRef.current = [];
    const mimeType = getSupportedMimeType();

    try {
      const mediaRecorder = new MediaRecorder(stream, { mimeType });

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(recordedChunksRef.current, {
          type: mediaRecorder.mimeType || 'video/webm',
        });

        setRecordedBlob(blob);

        try {
          const videoId = await saveVideo(blob);
          setRecordedVideoId(videoId);
          onStatusChange(`Video saved locally (ID: ${videoId}). Ready to upload.`);
          if (onVideoSaved) {
            onVideoSaved();
          }
        } catch (error) {
          onStatusChange(`Error saving video: ${error.message}`);
          console.error('Save error:', error);
        }
      };

      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
      setIsRecording(true);
      onStatusChange('Recording...');
    } catch (error) {
      onStatusChange(`Recording error: ${error.message}`);
      console.error('Recording error:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current?.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      onStatusChange('Stopping recording...');
    }
  };

  return {
    isRecording,
    recordedBlob,
    recordedVideoId,
    startRecording,
    stopRecording,
  };
};
