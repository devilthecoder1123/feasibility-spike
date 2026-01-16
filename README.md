# Video Recording with Local Backup - Feasibility Spike

## Overview

This is a proof of concept demonstrating that a mobile web app can:
1. Record video using the device camera
2. Store videos locally on the device (persistent storage)
3. Attempt cloud upload via a backend API
4. Preserve videos even if upload fails or the page is closed

## Tech Stack

- **Frontend**: React.js with React Hooks
- **Backend**: Node.js with Express
- **Storage**: IndexedDB (client-side)
- **File Upload**: Multer (server-side)

## Project Structure

```
fr-free/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── VideoRecorder.js    # Camera and recording component
│   │   │   └── VideoList.js        # List of stored videos
│   │   ├── utils/
│   │   │   ├── indexedDB.js        # IndexedDB operations
│   │   │   └── upload.js           # Upload API calls
│   │   ├── App.js                  # Main app component
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── server/                 # Node.js/Express backend
│   ├── server.js          # Express server with upload endpoints
│   └── package.json
├── package.json           # Root package.json with convenience scripts
└── README.md
```

## How It Works

### Local Storage: IndexedDB

The app uses **IndexedDB** to store video Blobs locally on the device. IndexedDB is:
- A browser API for storing large amounts of structured data
- Persistent (survives browser refresh, tab close, app restart)
- Can store binary data like video files
- Widely supported on modern mobile browsers

**Storage Flow:**
1. User records video → MediaRecorder captures video chunks
2. Recording stops → Video is immediately saved to IndexedDB (React component handles this)
3. Upload attempt happens via backend API (can fail without losing video)
4. Video remains in IndexedDB until explicitly deleted

### Video Recording: MediaRecorder API

Uses the standard `MediaRecorder` API:
- Accesses camera via `getUserMedia()`
- Records video with audio
- Automatically handles format compatibility (falls back from webm to mp4 for iOS)

### Backend Upload API

The Node.js/Express server provides:
- `/api/upload` - Main upload endpoint with simulated 50% failure rate
- `/api/upload/success` - Force success endpoint (for testing)
- `/api/upload/fail` - Force failure endpoint (for testing)
- `/api/health` - Health check endpoint

The server uses Multer for handling multipart/form-data file uploads in memory (for POC - production would save to cloud storage).

## Setup & Installation

### Prerequisites

- Node.js 16+ and npm
- For mobile testing: Your computer and mobile device on the same network, or a tunneling service like ngrok

### Installation

1. **Install dependencies:**
   ```bash
   # Install root dependencies (concurrently)
   npm install
   
   # Install all dependencies (root, client, server)
   npm run install:all
   ```

   Or install individually:
   ```bash
   # Root
   npm install
   
   # Client
   cd client && npm install
   
   # Server
   cd server && npm install
   ```

### Running the Application

**Option 1: Run both client and server concurrently (recommended):**
```bash
npm run dev
```

This starts:
- React dev server on `http://localhost:3000`
- Express server on `http://localhost:3001`

**Option 2: Run separately:**

Terminal 1 (Server):
```bash
cd server
npm run dev
```

Terminal 2 (Client):
```bash
cd client
npm start
```

### Building for Production

```bash
# Build React app
npm run build

# The built files will be in client/build/
# Serve the server and point it to serve the React build
cd server
npm start
```

## Testing on Mobile Device

### Using Local Network

1. **Find your computer's IP address:**
   ```bash
   # macOS/Linux
   ifconfig | grep "inet "
   
   # Windows
   ipconfig
   ```

2. **Start the development servers:**
   ```bash
   npm run dev
   ```

3. **Access from mobile device:**
   - Ensure mobile device is on the same Wi-Fi network
   - Open mobile browser and navigate to: `http://YOUR_IP:3000`
   - The React app will proxy API calls to `http://YOUR_IP:3001`

### Using ngrok (for testing over internet)

1. **Install ngrok:**
   ```bash
   npm install -g ngrok
   # Or download from https://ngrok.com
   ```

2. **Start servers:**
   ```bash
   npm run dev
   ```

3. **Create tunnel:**
   ```bash
   # Tunnel React app (port 3000)
   ngrok http 3000
   ```

4. **Access via ngrok URL** shown in terminal (e.g., `https://abc123.ngrok.io`)

   **Note:** You'll need to update the API URL in the React app or set up ngrok for port 3001 as well and update the proxy.

### Testing the Flow

1. **Grant camera permissions** when prompted
2. **Click "Start Camera"** → Camera preview appears
3. **Click "Record"** → Recording starts
4. **Click "Stop"** → Video is automatically saved to IndexedDB
5. **Click "Upload"** → Upload attempts to backend (50% chance of failure)
6. **Refresh the page** → Video should still appear in "Stored Videos"
7. **Close and reopen browser** → Video should still be there

### Simulating Upload Failures

The backend has a 50% chance of simulated failure. For testing:

**Force failure:**
- Use the `/api/upload/fail` endpoint (modify `upload.js` to use `uploadVideoFail` function)

**Force success:**
- Use the `/api/upload/success` endpoint (modify `upload.js` to use `uploadVideoSuccess` function)

## Platform Support & Limitations

### iOS Safari

**✅ Supported:**
- Camera access via getUserMedia()
- Video recording (MediaRecorder)
- IndexedDB storage

**⚠️ Limitations:**
- Video format: iOS Safari prefers `video/mp4` over `video/webm`
- Storage quota: IndexedDB uses same quota as Safari's general storage (~50MB-1GB depending on device, but can request more)
- Background recording: If user switches apps, recording may pause
- Battery: Video recording is intensive and drains battery quickly

**Storage Persistence:**
- Videos persist after refresh ✅
- Videos persist after closing tab ✅
- Videos persist after closing Safari (if not cleared by user) ✅
- Videos may be cleared if device storage is low ⚠️

### Android Chrome

**✅ Supported:**
- Camera access via getUserMedia()
- Video recording (MediaRecorder)
- IndexedDB storage
- Better format support (webm works well)

**⚠️ Limitations:**
- Storage quota: Similar to iOS, but generally more generous
- Background recording: Better handling than iOS, but still limited
- Battery: Same intensive usage concerns

**Storage Persistence:**
- Videos persist after refresh ✅
- Videos persist after closing tab ✅
- Videos persist after closing browser ✅
- Videos may be cleared if storage is low or user clears site data ⚠️

## Key Features

### React Components

- **VideoRecorder**: Handles camera access, recording, and upload
  - Uses React hooks (useState, useRef, useEffect)
  - Manages MediaRecorder lifecycle
  - Immediately saves to IndexedDB after recording
  
- **VideoList**: Displays all stored videos
  - Fetches videos from IndexedDB
  - Allows retry upload and delete operations
  - Shows video metadata (ID, timestamp, size, type)

### IndexedDB Utilities

- `initDB()` - Initialize database connection
- `saveVideo(blob)` - Save video to IndexedDB
- `getAllVideos()` - Retrieve all stored videos
- `getVideoById(id)` - Get specific video
- `deleteVideo(id)` - Delete video from storage
- `markVideoAsUploaded(id)` - Mark video as successfully uploaded

### Upload Utilities

- `uploadVideo(blob, id, onProgress)` - Main upload function with progress tracking
- Uses XMLHttpRequest for better progress tracking
- Handles errors gracefully

## Is This Viable Long-Term?

### ✅ Yes, with caveats:

**Pros:**
- No native app required
- Works across platforms
- Standard web APIs
- Videos persist reliably
- React provides better state management and component structure
- Node.js backend allows real upload implementation
- Can store multiple videos
- Storage can be substantial (device-dependent)

**Cons & Considerations:**

1. **Storage Quota Limits:**
   - Browsers enforce storage quotas (typically 50MB-1GB, can request more)
   - User can clear site data, losing all videos
   - iOS may clear data if device storage is critically low

2. **No Guaranteed Persistence:**
   - Unlike native apps, browsers can clear IndexedDB
   - User privacy settings may block storage
   - Private/incognito mode has limitations

3. **Production Considerations:**
   - Need to monitor storage usage
   - Should implement cleanup/retention policies
   - Consider compression before storing
   - May need to request persistent storage permission for more reliable storage
   - Backend should save to cloud storage (S3, GCS, etc.) instead of memory
   - Add authentication and authorization
   - Implement proper error handling and logging

4. **Better Alternatives for Production:**
   - **Service Worker + Cache API**: Can cache videos, but more complex
   - **File System Access API**: Better for files, but limited mobile support
   - **Progressive Web App (PWA)**: Can request "persistent storage" permission

### Recommendation

**For a production app**, this approach is viable but should be enhanced with:

1. **Storage Management:**
   - Compress videos before storing
   - Implement retention policies (delete after N days)
   - Monitor storage quota usage
   - Request persistent storage permission

2. **Upload Strategy:**
   - Queue uploads for retry
   - Background sync (via Service Worker)
   - Resume interrupted uploads
   - Clear from IndexedDB only after confirmed successful upload
   - Add upload retry with exponential backoff

3. **Backend Enhancements:**
   - Save to cloud storage (AWS S3, Google Cloud Storage, etc.)
   - Add authentication/authorization
   - Store metadata in database
   - Implement proper file validation
   - Add rate limiting

4. **User Experience:**
   - Show storage usage
   - Allow manual cleanup
   - Indicate upload status clearly
   - Handle storage quota exceeded errors
   - Add loading states and progress indicators

## Technical Details

### Database Schema (IndexedDB)

```javascript
{
  id: auto-increment number,
  blob: Blob (video file),
  timestamp: number (Date.now()),
  size: number (bytes),
  type: string (MIME type),
  uploaded: boolean (upload status)
}
```

### API Endpoints

- `GET /api/health` - Health check
- `POST /api/upload` - Upload video (50% failure rate for POC)
- `POST /api/upload/success` - Force successful upload (testing)
- `POST /api/upload/fail` - Force failed upload (testing)

### Storage Size

- 1 minute of 720p video ≈ 10-50 MB (depends on bitrate)
- IndexedDB can store hundreds of MBs to GBs (device-dependent)
- Practical limit: Usually 50MB-1GB before quota warnings

### Security & Privacy

- Videos stored only on device (local IndexedDB)
- No automatic cloud sync
- User controls when to upload
- User can clear data anytime
- Backend currently doesn't persist files (memory storage) - for POC only

## Development

### Environment Variables

Create `.env` files if needed:

**client/.env:**
```
REACT_APP_API_URL=http://localhost:3001/api
```

**server/.env:**
```
PORT=3001
NODE_ENV=development
```

### Scripts

**Root:**
- `npm run dev` - Run client and server concurrently
- `npm run install:all` - Install all dependencies
- `npm run build` - Build React app for production

**Client:**
- `npm start` - Start React dev server
- `npm run build` - Build for production
- `npm test` - Run tests

**Server:**
- `npm start` - Start production server
- `npm run dev` - Start with nodemon (auto-restart)

## Browser Compatibility

| Browser | Camera | Recording | IndexedDB | Status |
|---------|--------|-----------|-----------|--------|
| iOS Safari 11+ | ✅ | ✅ | ✅ | Works |
| Android Chrome 60+ | ✅ | ✅ | ✅ | Works |
| Samsung Internet | ✅ | ✅ | ✅ | Works |
| Firefox Mobile | ✅ | ✅ | ✅ | Works |

## Conclusion

**✅ This approach is feasible for a production mobile web app**, provided you:

1. Implement proper storage management
2. Handle quota limits gracefully
3. Add upload retry/queue mechanisms
4. Consider requesting persistent storage permissions
5. Monitor and clean up old videos
6. Implement proper backend storage (cloud services)
7. Add authentication and security measures

The core functionality (record → save locally → upload) works reliably across modern mobile browsers with React and Node.js. The main production considerations are around storage management, upload reliability, and backend infrastructure, not the fundamental capability.
