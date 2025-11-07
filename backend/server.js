const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const travelRoutes = require('./routes/travel');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/travel', travelRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ 
    message: 'Indian States Travel Itinerary Planner API',
    version: '1.0.0',
    status: 'running'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}`);
});