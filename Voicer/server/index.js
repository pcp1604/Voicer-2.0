const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Create upload directories
const uploadDirs = ['uploads/voices', 'uploads/songs', 'outputs'];
uploadDirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'voice') {
      cb(null, 'uploads/voices/');
    } else if (file.fieldname === 'song') {
      cb(null, 'uploads/songs/');
    }
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['audio/mpeg', 'audio/wav', 'audio/mp3', 'audio/wave'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files (MP3, WAV) are allowed'), false);
    }
  }
});

// In-memory storage for demo purposes (replace with database)
const jobs = new Map();

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'AI Song Voice Converter API is running' });
});

// Upload voice sample
app.post('/api/upload-voice', upload.single('voice'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No voice file uploaded' });
    }

    const jobId = uuidv4();
    const voiceFile = {
      id: jobId,
      filename: req.file.filename,
      originalName: req.file.originalname,
      path: req.file.path,
      status: 'uploaded',
      createdAt: new Date(),
      trainingProgress: 0
    };

    jobs.set(jobId, voiceFile);

    // Simulate training process
    setTimeout(() => {
      const job = jobs.get(jobId);
      if (job) {
        job.status = 'training';
        job.trainingProgress = 25;
        io.emit('training-update', { jobId, progress: 25, status: 'training' });
      }
    }, 2000);

    setTimeout(() => {
      const job = jobs.get(jobId);
      if (job) {
        job.trainingProgress = 50;
        io.emit('training-update', { jobId, progress: 50, status: 'training' });
      }
    }, 4000);

    setTimeout(() => {
      const job = jobs.get(jobId);
      if (job) {
        job.trainingProgress = 75;
        io.emit('training-update', { jobId, progress: 75, status: 'training' });
      }
    }, 6000);

    setTimeout(() => {
      const job = jobs.get(jobId);
      if (job) {
        job.status = 'ready';
        job.trainingProgress = 100;
        io.emit('training-update', { jobId, progress: 100, status: 'ready' });
      }
    }, 8000);

    res.json({ 
      success: true, 
      jobId, 
      message: 'Voice uploaded successfully. Training will begin shortly.' 
    });
  } catch (error) {
    console.error('Voice upload error:', error);
    res.status(500).json({ error: 'Failed to upload voice file' });
  }
});

// Upload song for conversion
app.post('/api/upload-song', upload.single('song'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No song file uploaded' });
    }

    const { jobId, pitchAdjustment = 0, tempoAdjustment = 1.0 } = req.body;
    
    if (!jobId || !jobs.has(jobId)) {
      return res.status(400).json({ error: 'Invalid job ID' });
    }

    const job = jobs.get(jobId);
    if (job.status !== 'ready') {
      return res.status(400).json({ error: 'Voice model not ready yet' });
    }

    const conversionId = uuidv4();
    const songFile = {
      id: conversionId,
      jobId,
      filename: req.file.filename,
      originalName: req.file.originalname,
      path: req.file.path,
      pitchAdjustment: parseFloat(pitchAdjustment),
      tempoAdjustment: parseFloat(tempoAdjustment),
      status: 'converting',
      createdAt: new Date(),
      conversionProgress: 0
    };

    jobs.set(conversionId, songFile);

    // Simulate conversion process
    setTimeout(() => {
      const conversion = jobs.get(conversionId);
      if (conversion) {
        conversion.conversionProgress = 25;
        io.emit('conversion-update', { conversionId, progress: 25, status: 'converting' });
      }
    }, 2000);

    setTimeout(() => {
      const conversion = jobs.get(conversionId);
      if (conversion) {
        conversion.conversionProgress = 50;
        io.emit('conversion-update', { conversionId, progress: 50, status: 'converting' });
      }
    }, 4000);

    setTimeout(() => {
      const conversion = jobs.get(conversionId);
      if (conversion) {
        conversion.conversionProgress = 75;
        io.emit('conversion-update', { conversionId, progress: 75, status: 'converting' });
      }
    }, 6000);

    setTimeout(() => {
      const conversion = jobs.get(conversionId);
      if (conversion) {
        conversion.status = 'completed';
        conversion.conversionProgress = 100;
        conversion.outputPath = `outputs/${conversionId}-converted.mp3`;
        io.emit('conversion-update', { conversionId, progress: 100, status: 'completed' });
      }
    }, 8000);

    res.json({ 
      success: true, 
      conversionId, 
      message: 'Song uploaded successfully. Conversion will begin shortly.' 
    });
  } catch (error) {
    console.error('Song upload error:', error);
    res.status(500).json({ error: 'Failed to upload song file' });
  }
});

// Get job status
app.get('/api/job/:id', (req, res) => {
  const jobId = req.params.id;
  const job = jobs.get(jobId);
  
  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }

  res.json(job);
});

// Download converted song
app.get('/api/download/:id', (req, res) => {
  const conversionId = req.params.id;
  const conversion = jobs.get(conversionId);
  
  if (!conversion || conversion.status !== 'completed') {
    return res.status(404).json({ error: 'Conversion not found or not completed' });
  }

  // For demo purposes, return the original file
  // In production, this would be the converted file
  res.download(conversion.path, `${conversion.originalName}-converted.mp3`);
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
