import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Upload, Mic, AlertCircle, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const VoiceUpload = () => {
  const navigate = useNavigate();
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      setUploadedFile(file);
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

  const handleUpload = async () => {
    if (!uploadedFile) {
      toast.error('Please select a voice file first');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('voice', uploadedFile);

    try {
      const response = await axios.post('/api/upload-voice', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        toast.success('Voice uploaded successfully! Training will begin shortly.');
        navigate(`/training/${response.data.jobId}`);
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(error.response?.data?.error || 'Failed to upload voice file');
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
        className="w-full max-w-2xl"
      >
        <div className="glass-effect p-8 rounded-3xl">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Mic className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="text-4xl font-bold text-white mb-4">
              Upload Your Voice Sample
            </h1>
            <p className="text-gray-300 text-lg">
              Record a clear, 30-60 second demo of your voice. The better the quality, 
              the better the AI will learn your unique vocal characteristics.
            </p>
          </div>

          <div
            {...getRootProps()}
            className={`upload-area p-12 rounded-2xl text-center cursor-pointer transition-all duration-300 ${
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
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto" />
                <div>
                  <p className="text-green-400 font-semibold text-lg">
                    File Selected Successfully!
                  </p>
                  <p className="text-gray-300 mt-2">{uploadedFile.name}</p>
                  <p className="text-sm text-gray-400 mt-1">
                    {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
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
                    {isDragActive ? 'Drop your voice file here' : 'Drag & drop your voice file here'}
                  </p>
                  <p className="text-gray-400">or click to browse</p>
                  <p className="text-sm text-gray-500 mt-4">
                    Supports MP3, WAV, M4A (max 50MB)
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          <div className="mt-8 space-y-4">
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-yellow-200">
                  <p className="font-semibold mb-1">Tips for best results:</p>
                  <ul className="space-y-1 text-yellow-100/80">
                    <li>• Speak clearly and at normal volume</li>
                    <li>• Use a quiet environment with minimal background noise</li>
                    <li>• Record for 30-60 seconds if possible</li>
                    <li>• Include some variation in pitch and tone</li>
                  </ul>
                </div>
              </div>
            </div>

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
                'Start Training Process'
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default VoiceUpload;
