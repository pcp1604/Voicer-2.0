import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { useSocket } from '../context/SocketContext';

const TrainingStatus = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { socket } = useSocket();
  const [job, setJob] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('training');

  useEffect(() => {
    const fetchJobStatus = async () => {
      try {
        const response = await axios.get(`/api/job/${jobId}`);
        setJob(response.data);
        setProgress(response.data.trainingProgress || 0);
        setStatus(response.data.status);
      } catch (error) {
        console.error('Error fetching job status:', error);
      }
    };

    fetchJobStatus();

    // Listen for training updates
    if (socket) {
      socket.on('training-update', (data) => {
        if (data.jobId === jobId) {
          setProgress(data.progress);
          setStatus(data.status);
        }
      });
    }

    return () => {
      if (socket) {
        socket.off('training-update');
      }
    };
  }, [jobId, socket]);

  useEffect(() => {
    if (status === 'ready') {
      // Redirect to song upload after a short delay
      setTimeout(() => {
        navigate(`/upload-song/${jobId}`);
      }, 2000);
    }
  }, [status, jobId, navigate]);

  const getStatusIcon = () => {
    switch (status) {
      case 'uploaded':
        return <Clock className="w-8 h-8 text-yellow-400" />;
      case 'training':
        return <Brain className="w-8 h-8 text-blue-400 animate-pulse" />;
      case 'ready':
        return <CheckCircle className="w-8 h-8 text-green-400" />;
      case 'error':
        return <AlertCircle className="w-8 h-8 text-red-400" />;
      default:
        return <Clock className="w-8 h-8 text-gray-400" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'uploaded':
        return 'Preparing for training...';
      case 'training':
        return 'AI is learning your voice...';
      case 'ready':
        return 'Training complete! Ready for song conversion.';
      case 'error':
        return 'Training failed. Please try again.';
      default:
        return 'Processing...';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'uploaded':
        return 'text-yellow-400';
      case 'training':
        return 'text-blue-400';
      case 'ready':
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
        className="w-full max-w-2xl"
      >
        <div className="glass-effect p-8 rounded-3xl">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              {getStatusIcon()}
            </motion.div>
            <h1 className="text-4xl font-bold text-white mb-4">
              Training Your Voice Model
            </h1>
            <p className={`text-lg font-semibold ${getStatusColor()}`}>
              {getStatusText()}
            </p>
          </div>

          <div className="space-y-6">
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-300">
                <span>Progress</span>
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

            {/* Training Steps */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  progress >= 25 ? 'bg-green-500' : 'bg-gray-600'
                }`}>
                  {progress >= 25 && <CheckCircle className="w-4 h-4 text-white" />}
                </div>
                <span className="text-gray-300">Analyzing voice characteristics</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  progress >= 50 ? 'bg-green-500' : 'bg-gray-600'
                }`}>
                  {progress >= 50 && <CheckCircle className="w-4 h-4 text-white" />}
                </div>
                <span className="text-gray-300">Extracting vocal features</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  progress >= 75 ? 'bg-green-500' : 'bg-gray-600'
                }`}>
                  {progress >= 75 && <CheckCircle className="w-4 h-4 text-white" />}
                </div>
                <span className="text-gray-300">Building neural network model</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  progress >= 100 ? 'bg-green-500' : 'bg-gray-600'
                }`}>
                  {progress >= 100 && <CheckCircle className="w-4 h-4 text-white" />}
                </div>
                <span className="text-gray-300">Finalizing voice model</span>
              </div>
            </div>

            {/* Status Message */}
            {status === 'ready' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-green-500/10 border border-green-500/20 rounded-lg p-4"
              >
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <div>
                    <p className="text-green-400 font-semibold">Training Complete!</p>
                    <p className="text-green-200 text-sm">
                      Your voice model is ready. Redirecting to song upload...
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-red-500/10 border border-red-500/20 rounded-lg p-4"
              >
                <div className="flex items-center space-x-3">
                  <AlertCircle className="w-6 h-6 text-red-400" />
                  <div>
                    <p className="text-red-400 font-semibold">Training Failed</p>
                    <p className="text-red-200 text-sm">
                      There was an error processing your voice sample. Please try again.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TrainingStatus;
