import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mic, Music, Download, Sparkles } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Mic className="w-8 h-8" />,
      title: "Upload Your Voice",
      description: "Record a short demo of your voice for AI training"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "AI Training",
      description: "Our AI learns your unique voice characteristics"
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: "Upload Any Song",
      description: "Choose any MP3 or WAV file to convert"
    },
    {
      icon: <Download className="w-8 h-8" />,
      title: "Download Result",
      description: "Get your personalized song in your own voice"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
          AI Song Voice
          <span className="gradient-text block">Converter</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl">
          Transform any song into your own voice with cutting-edge AI technology. 
          Just upload your voice sample and any song - we'll handle the rest!
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/upload-voice')}
          className="btn-primary text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl"
        >
          Get Started Now
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
            className="glass-effect p-6 rounded-2xl text-center hover:scale-105 transition-all duration-300"
          >
            <div className="text-primary-400 mb-4 flex justify-center">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-300">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="mt-16 text-center"
      >
        <p className="text-gray-300 text-lg">
          Powered by advanced AI voice cloning technology
        </p>
        <div className="flex justify-center space-x-4 mt-4">
          <span className="px-4 py-2 bg-white/10 rounded-full text-sm">So-VITS-SVC</span>
          <span className="px-4 py-2 bg-white/10 rounded-full text-sm">RVC</span>
          <span className="px-4 py-2 bg-white/10 rounded-full text-sm">ElevenLabs</span>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
