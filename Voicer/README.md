# AI Song Voice Converter

A modern web application that uses AI technology to convert any song into your own voice. Upload a voice sample, let the AI learn your vocal characteristics, then convert any song to sound like you!

## Features

- 🎤 **Voice Upload**: Upload a clear voice sample for AI training
- 🧠 **AI Training**: Advanced voice cloning using So-VITS-SVC/RVC technology
- 🎵 **Song Conversion**: Convert any MP3/WAV song to your voice
- ⚙️ **Customizable Settings**: Adjust pitch, tempo, and volume
- 📱 **Modern UI**: Beautiful, responsive design with TailwindCSS
- 🔄 **Real-time Updates**: Live progress tracking with WebSocket
- 📥 **Easy Download**: Download your converted songs instantly

## Tech Stack

### Backend
- **Node.js** with Express.js
- **Socket.io** for real-time communication
- **Multer** for file uploads
- **FFmpeg** for audio processing
- **Librosa** for audio analysis

### Frontend
- **React 18** with React Router
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **React Dropzone** for file uploads
- **Socket.io Client** for real-time updates

### AI & Storage
- **So-VITS-SVC** or **RVC** for voice cloning
- **ElevenLabs API** (optional)
- **Firebase/AWS S3** for file storage
- **MongoDB/Firestore** for metadata

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- FFmpeg installed on your system

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-song-voice-converter
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on http://localhost:5000
   - Frontend React app on http://localhost:3000

### Usage

1. **Upload Voice Sample**
   - Go to the home page and click "Get Started"
   - Record or upload a 30-60 second voice sample
   - Wait for AI training to complete

2. **Upload Song**
   - Once training is complete, upload any MP3/WAV song
   - Adjust pitch, tempo, and volume settings
   - Start the conversion process

3. **Download Result**
   - Preview your converted song
   - Download the final MP3 file

## API Endpoints

### Voice Upload
```
POST /api/upload-voice
Content-Type: multipart/form-data
Body: voice file
```

### Song Upload
```
POST /api/upload-song
Content-Type: multipart/form-data
Body: song file, jobId, settings
```

### Job Status
```
GET /api/job/:id
```

### Download Result
```
GET /api/download/:id
```

## Project Structure

```
ai-song-voice-converter/
├── server/
│   └── index.js              # Express server
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── context/          # React context
│   │   └── App.js           # Main app component
│   └── package.json
├── uploads/                  # Uploaded files
├── outputs/                  # Converted files
└── package.json
```

## Development

### Backend Development
```bash
npm run server
```

### Frontend Development
```bash
npm run client
```

### Building for Production
```bash
npm run build
```

## AI Integration

The application is designed to work with various voice cloning technologies:

1. **So-VITS-SVC**: Open-source voice conversion
2. **RVC (Retrieval-based Voice Conversion)**: Real-time voice conversion
3. **ElevenLabs API**: Commercial voice cloning service

To integrate with a specific AI service, modify the conversion logic in the backend.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support and questions, please open an issue on GitHub.

---

**Note**: This is a demo application. For production use, ensure proper security measures, error handling, and scalability considerations are implemented.
