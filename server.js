const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Simulated sign language classes
const SIGN_CLASSES = [
  'Hello', 'Thank You', 'I Love You', 'Yes', 'No', 
  'Please', 'Help', 'Sorry', 'Water', 'Eat'
];

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'SignSense Backend is running',
    timestamp: new Date().toISOString()
  });
});

// Detect from base64 image
app.post('/api/detect-base64', async (req, res) => {
  try {
    const { image } = req.body;
    
    if (!image) {
      return res.status(400).json({ error: 'No image data provided' });
    }

    console.log('Processing image detection request...');

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock prediction
    const randomIndex = Math.floor(Math.random() * SIGN_CLASSES.length);
    const confidence = (Math.random() * 0.3 + 0.7).toFixed(2); // 0.7 to 1.0
    
    res.json({
      success: true,
      prediction: SIGN_CLASSES[randomIndex],
      confidence: parseFloat(confidence),
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Detection error:', error);
    res.status(500).json({ 
      error: 'Failed to process image',
      message: error.message 
    });
  }
});

// Get available gestures
app.get('/api/gestures', (req, res) => {
  res.json({
    gestures: SIGN_CLASSES,
    total: SIGN_CLASSES.length
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 SignSense Backend running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🎯 Ready for sign language detection!`);
});