import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import VideoRecorder from './components/VideoRecorder';
import VideoList from './components/VideoList';
import StatusMessage from './components/StatusMessage';
import { initDB } from './utils/indexedDB';

function App() {
  const [dbReady, setDbReady] = useState(false);
  const [status, setStatus] = useState('Initializing...');
  const [statusType, setStatusType] = useState('info');
  const videoListRef = useRef(null);

  useEffect(() => {
    const initialize = async () => {
      try {
        await initDB();
        setDbReady(true);
        setStatus('Ready. Click "Start Camera" to begin.');
        setStatusType('success');
      } catch (error) {
        setStatus(`Error initializing: ${error.message}`);
        setStatusType('error');
        console.error('Init error:', error);
      }
    };

    initialize();
  }, []);

  const handleStatusChange = (message) => {
    setStatus(message);
    if (message.includes('Error') || message.includes('failed')) {
      setStatusType('error');
    } else if (message.includes('success') || message.includes('saved')) {
      setStatusType('success');
    } else if (message.includes('Warning') || message.includes('⚠️')) {
      setStatusType('warning');
    } else {
      setStatusType('info');
    }
  };

  const handleVideoSaved = () => {
    if (videoListRef.current) {
      videoListRef.current.refresh();
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>🎥 Video Recorder</h1>
        <StatusMessage message={status} type={statusType} />
        
        {dbReady && (
          <>
            <VideoRecorder onStatusChange={handleStatusChange} onVideoSaved={handleVideoSaved} />
            <VideoList ref={videoListRef} onStatusChange={handleStatusChange} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;

