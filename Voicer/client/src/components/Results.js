import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Play, Pause, RotateCcw, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { useSocket } from '../context/SocketContext';

const Results = () => {
  const { conversionId } = useParams();
  const navigate = useNavigate();
  const { socket } = useSocket();
  const [conversion, setConversion] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('converting');
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);

  useEffect(() => {
    const fetchConversionStatus = async () => {
      try {
        const response = await axios.get(`/api/job/${conversionId}`);
        setConversion(response.data);
        setProgress(response.data.conversionProgress || 0);
        setStatus(response.data.status);
      } catch (error) {
        console.error('Error fetching conversion status:', error);
      }
    };

    fetchConversionStatus();

    // Listen for conversion updates
    if (socket) {
      socket.on('conversion-update', (data) => {
        if (data.conversionId === conversionId) {
          setProgress(data.progress);
          setStatus(data.status);
        }
      });
    }

    return () => {
      if (socket) {
        socket.off('conversion-update');
      }
    };
  }, [conversionId, socket]);

  const togglePlayPause = () => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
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

  const handleDownload = async () => {
    try {
      const response = await axios.get(`/api/download/${conversionId}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${conversion?.originalName}-converted.mp3`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download error:', error);
    }
  };

  const handleNewConversion = () => {
    navigate('/');
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'converting':
        return <Clock className="w-8 h-8 text-blue-400 animate-pulse" />;
      case 'completed':
        return <CheckCircle className="w-8 h-8 text-green-400" />;
      case 'error':
        return <AlertCircle className="w-8 h-8 text-red-400" />;
      default:
        return <Clock className="w-8 h-8 text-gray-400" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'converting':
        return 'Converting song to your voice...';
      case 'completed':
        return 'Conversion complete! Your personalized song is ready.';
      case 'error':
        return 'Conversion failed. Please try again.';
      default:
        return 'Processing...';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'converting':
        return 'text-blue-400';
      case 'completed':
        return 'text-green-400';
      case 'error':
        return 'text-red-400';
      default:
        return 'text-gray-400';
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
              className="w-24 h-24 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              {getStatusIcon()}
            </motion.div>
            <h1 className="text-4xl font-bold text-white mb-4">
              {status === 'completed' ? 'Your Song is Ready!' : 'Converting Your Song'}
            </h1>
            <p className={`text-lg font-semibold ${getStatusColor()}`}>
              {getStatusText()}
            </p>
          </div>

          {status === 'converting' && (
            <div className="space-y-6">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-300">
                  <span>Conversion Progress</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <motion.div
                    className="progress-bar h-3 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Conversion Steps */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    progress >= 25 ? 'bg-green-500' : 'bg-gray-600'
                  }`}>
                    {progress >= 25 && <CheckCircle className="w-4 h-4 text-white" />}
                  </div>
                  <span className="text-gray-300">Analyzing song structure</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    progress >= 50 ? 'bg-green-500' : 'bg-gray-600'
                  }`}>
                    {progress >= 50 && <CheckCircle className="w-4 h-4 text-white" />}
                  </div>
                  <span className="text-gray-300">Applying voice conversion</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    progress >= 75 ? 'bg-green-500' : 'bg-gray-600'
                  }`}>
                    {progress >= 75 && <CheckCircle className="w-4 h-4 text-white" />}
                  </div>
                  <span className="text-gray-300">Optimizing audio quality</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    progress >= 100 ? 'bg-green-500' : 'bg-gray-600'
                  }`}>
                    {progress >= 100 && <CheckCircle className="w-4 h-4 text-white" />}
                  </div>
                  <span className="text-gray-300">Finalizing output</span>
                </div>
              </div>
            </div>
          )}

          {status === 'completed' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* Audio Player */}
              <div className="bg-white/5 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4 text-center">
                  Preview Your Converted Song
                </h3>
                <div className="flex items-center justify-center space-x-4">
                  <button
                    onClick={togglePlayPause}
                    className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
                  >
                    {isPlaying ? <Pause className="w-8 h-8 text-white" /> : <Play className="w-8 h-8 text-white" />}
                  </button>
                  <div className="text-center">
                    <p className="text-white font-semibold text-lg">
                      {conversion?.originalName || 'Your Song'}
                    </p>
                    <p className="text-gray-400 text-sm">Converted to your voice</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownload}
                  className="btn-primary text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2"
                >
                  <Download className="w-6 h-6" />
                  <span>Download MP3</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNewConversion}
                  className="btn-secondary text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2"
                >
                  <RotateCcw className="w-6 h-6" />
                  <span>Convert Another Song</span>
                </motion.button>
              </div>

              {/* Success Message */}
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-6">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                  <div>
                    <p className="text-green-400 font-semibold text-lg">Conversion Successful!</p>
                    <p className="text-green-200">
                      Your song has been successfully converted to your voice. 
                      The AI has preserved the original pitch, rhythm, and musical quality 
                      while applying your unique vocal characteristics.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-red-500/10 border border-red-500/20 rounded-lg p-6"
            >
              <div className="flex items-center space-x-3">
                <AlertCircle className="w-8 h-8 text-red-400" />
                <div>
                  <p className="text-red-400 font-semibold text-lg">Conversion Failed</p>
                  <p className="text-red-200">
                    There was an error converting your song. This could be due to 
                    audio format issues or processing limitations. Please try again 
                    with a different song or contact support.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Results;
