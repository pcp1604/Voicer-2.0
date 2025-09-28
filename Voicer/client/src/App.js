import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Home from './components/Home';
import VoiceUpload from './components/VoiceUpload';
import TrainingStatus from './components/TrainingStatus';
import SongUpload from './components/SongUpload';
import Results from './components/Results';
import { SocketProvider } from './context/SocketContext';

function App() {
  return (
    <SocketProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#fff',
              },
            }}
          />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/upload-voice" element={<VoiceUpload />} />
            <Route path="/training/:jobId" element={<TrainingStatus />} />
            <Route path="/upload-song/:jobId" element={<SongUpload />} />
            <Route path="/results/:conversionId" element={<Results />} />
          </Routes>
        </div>
      </Router>
    </SocketProvider>
  );
}

export default App;
