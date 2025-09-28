import React, { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Upload, Music, Play, Pause, Volume2, Settings } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const SongUpload = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [audioPreview, setAudioPreview] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [settings, setSettings] = useState({
    pitchAdjustment: 0,
    tempoAdjustment: 1.0,
    volumeBoost: 0
  });

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      setUploadedFile(file);
      const audioUrl = URL.createObjectURL(file);
      setAudioPreview(audioUrl);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/*': ['.mp3', '.wav', '.m4a']
    },
    maxFiles: 1,
    maxSize: 50 * 1024 * 1024 // 50MB
  });

  const togglePlayPause = () => {
    if (audioPreview) {
      const audio = new Audio(audioPreview);
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        audio.play();
        setIsPlaying(true);
        audio.onended = () => setIsPlaying(false);
      }
    }
  };

  const handleUpload = async () => {
    if (!uploadedFile) {
      toast.error('Please select a song file first');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('song', uploadedFile);
    formData.append('jobId', jobId);
    formData.append('pitchAdjustment', settings.pitchAdjustment);
    formData.append('tempoAdjustment', settings.tempoAdjustment);

    try {
      const response = await axios.post('/api/upload-song', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        toast.success('Song uploaded successfully! Conversion will begin shortly.');
        navigate(`/results/${response.data.conversionId}`);
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(error.response?.data?.error || 'Failed to upload song file');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-4xl"
      >
        <div className="glass-effect p-8 rounded-3xl">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-20 h-20 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Music className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="text-4xl font-bold text-white mb-4">
              Upload Your Song
            </h1>
            <p className="text-gray-300 text-lg">
              Choose any song you'd like to convert to your voice. 
              You can also adjust pitch and tempo settings for the best result.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* File Upload Section */}
            <div className="space-y-6">
              <div
                {...getRootProps()}
                className={`upload-area p-8 rounded-2xl text-center cursor-pointer transition-all duration-300 ${
                  isDragActive ? 'dragover' : ''
                } ${uploadedFile ? 'border-green-400 bg-green-50/10' : ''}`}
              >
                <input {...getInputProps()} />
                {uploadedFile ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-center space-x-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePlayPause();
                        }}
                        className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
                      >
                        {isPlaying ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-white" />}
                      </button>
                      <div className="text-left">
                        <p className="text-green-400 font-semibold text-lg">
                          {uploadedFile.name}
                        </p>
                        <p className="text-gray-300 text-sm">
                          {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="space-y-4"
                  >
                    <Upload className="w-16 h-16 text-gray-400 mx-auto" />
                    <div>
                      <p className="text-white text-xl font-semibold mb-2">
                        {isDragActive ? 'Drop your song here' : 'Drag & drop your song here'}
                      </p>
                      <p className="text-gray-400">or click to browse</p>
                      <p className="text-sm text-gray-500 mt-4">
                        Supports MP3, WAV, M4A (max 50MB)
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Settings Section */}
            <div className="space-y-6">
              <div className="bg-white/5 rounded-2xl p-6">
                <div className="flex items-center space-x-2 mb-6">
                  <Settings className="w-6 h-6 text-primary-400" />
                  <h3 className="text-xl font-semibold text-white">Conversion Settings</h3>
                </div>

                <div className="space-y-6">
                  {/* Pitch Adjustment */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Pitch Adjustment: {settings.pitchAdjustment > 0 ? '+' : ''}{settings.pitchAdjustment} semitones
                    </label>
                    <input
                      type="range"
                      min="-12"
                      max="12"
                      value={settings.pitchAdjustment}
                      onChange={(e) => setSettings(prev => ({ ...prev, pitchAdjustment: parseInt(e.target.value) }))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>-12</span>
                      <span>0</span>
                      <span>+12</span>
                    </div>
                  </div>

                  {/* Tempo Adjustment */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Tempo: {settings.tempoAdjustment}x
                    </label>
                    <input
                      type="range"
                      min="0.5"
                      max="2.0"
                      step="0.1"
                      value={settings.tempoAdjustment}
                      onChange={(e) => setSettings(prev => ({ ...prev, tempoAdjustment: parseFloat(e.target.value) }))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>0.5x</span>
                      <span>1.0x</span>
                      <span>2.0x</span>
                    </div>
                  </div>

                  {/* Volume Boost */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Volume Boost: {settings.volumeBoost > 0 ? '+' : ''}{settings.volumeBoost} dB
                    </label>
                    <input
                      type="range"
                      min="-10"
                      max="10"
                      value={settings.volumeBoost}
                      onChange={(e) => setSettings(prev => ({ ...prev, volumeBoost: parseInt(e.target.value) }))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>-10dB</span>
                      <span>0dB</span>
                      <span>+10dB</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Upload Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleUpload}
                disabled={!uploadedFile || uploading}
                className={`w-full py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                  uploadedFile && !uploading
                    ? 'btn-primary text-white'
                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                }`}
              >
                {uploading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Uploading...</span>
                  </div>
                ) : (
                  'Start Voice Conversion'
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SongUpload;
