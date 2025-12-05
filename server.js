
const express = require('express');
const axios = require('axios');  

// Create Express app
const app = express();

// Middleware to parse JSON
app.use(express.json());


// 1. HEALTH CHECK ENDPOINT
app.get('/', (req, res) => {
  res.json({
    service: 'Healthcare Lead Verification API',
    version: '1.0.0',
    status: 'operational',
    endpoints: {
      verify_lead: 'POST /api/verify',
      health: 'GET /'
    },
    note: 'Connected to n8n workflow for verification'
  });
});

// 2. VERIFICATION ENDPOINT (CONNECTS TO N8N)
app.post('/api/verify', async (req, res) => {
  console.log('Received verification request:', req.body);
  
  try {
    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'zip'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
        missing: missingFields,
        required: requiredFields
      });
    }
    
    // Prepare data for n8n 
    const n8nPayload = {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      zip: req.body.zip,
      service: req.body.service || 'General'
    };
    
    console.log('Sending to n8n:', n8nPayload);
    
    const n8nWebhookUrl = 'https://furqans09.app.n8n.cloud/webhook/f145950d-3905-4fb4-a9ac-bf5a6d88e160'
    
    // Call n8n webhook
    const n8nResponse = await axios.post(n8nWebhookUrl, n8nPayload, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 30000 
    });
    
    console.log('n8n response received');
    
    // Return n8n's verification results
    res.json({
      success: true,
      source: 'n8n_verification_workflow',
      timestamp: new Date().toISOString(),
      data: n8nResponse.data
    });
    
  } catch (error) {
    console.error(' Verification error:', error.message);
    
    // Handle different types of errors
    let statusCode = 500;
    let errorMessage = 'Verification failed';
    
    if (error.code === 'ECONNREFUSED') {
      statusCode = 503;
      errorMessage = 'Verification service unavailable';
    } else if (error.code === 'ETIMEDOUT') {
      statusCode = 504;
      errorMessage = 'Verification timeout';
    } else if (error.response) {
      // n8n returned an error
      statusCode = error.response.status;
      errorMessage = error.response.data?.error || 'n8n processing error';
    }
    
    res.status(statusCode).json({
      success: false,
      error: errorMessage,
      details: error.message,
      note: 'Check n8n webhook URL and workflow status'
    });
  }
});

// 3. INVALID ROUTE HANDLER
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    message: `Route ${req.originalUrl} does not exist`,
    available_endpoints: [
      'GET  /',
      'POST /api/verify'
    ]
  });
});

// START SERVER
const PORT = 3000;
app.listen(PORT, () => {
  console.log('=========================================');
  console.log('Healthcare Lead Verification API');
  console.log('=========================================');
  console.log(` Server: http://localhost:${PORT}`);
  console.log(`Health: http://localhost:${PORT}`);
  console.log(`Verify: POST http://localhost:${PORT}/api/verify`);
  console.log('');
  console.log(' NEXT STEP:');
  console.log('   1. Get n8n webhook URL');
  console.log('   2. Run workflow');
  console.log('   3. Test with Postman');
  console.log('=========================================');
});