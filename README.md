# Healthcare Lead Verification API

An Express.js API that verifies healthcare provider leads by integrating with n8n workflow and Google Gemini AI.

## 🚀 Quick Start

### Prerequisites
- Node.js 18 or higher
- n8n webhook URL (provided separately)
- n8n workflow must be active

### Installation
```bash
# Clone repository
git clone https://github.com/furqansautomation/Lead-Verification-API.git
cd lead-verification-api

# Install dependencies
npm install

# Configure n8n webhook URL
const n8nWebhookUrl = 'https://furqans09.app.n8n.cloud/webhook/f145950d-3905-4fb4-a9ac-bf5a6d88e16';

# Start server
npm start



# Healthcare Lead Verification API

A REST API for verifying healthcare leads with validation and third-party data integration.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm (Node Package Manager)

### Installation
1. Clone the repository:
```bash
git clone clone https://github.com/furqansautomation/Lead-Verification-API.git
cd Lead-Verification-API
Install dependencies:
# Install dependencies
npm install

# Configure n8n webhook URL
const n8nWebhookUrl = 'https://furqans09.app.n8n.cloud/webhook/f145950d-3905-4fb4-a9ac-bf5a6d88e16';

bash
npm start
Server runs at: http://localhost:3000

📡 API Usage
POST /verify-lead
Verifies healthcare lead information.

Sample Request:

json
{
  "name": "Dr Hailey Moore",
  "email": "hmoore@scrippsmedicalcenter.org",
  "phone": "858-555-2022",
  "zip": "92121",
  "serviceType": "ENT scribe"
}

Success Response (200):
json
{
  "success": true,
  "message": "Lead verified successfully",
  "data": {
    "name": "Dr Hailey Moore",
    "email": "hmoore@scrippsmedicalcenter.org",
    "phone": "858-555-2022",
    "zip": "92121",
    "serviceType": "ENT scribe",
    "verified": true,
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
Error Response (400):
json
{
  "success": false,
  "error": "Invalid email format",
  "message": "Please provide a valid email address"
}
🧪 Testing Commands
Test with cURL:
bash
curl -X POST http://localhost:3000/verify-lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dr Hailey Moore",
    "email": "hmoore@scrippsmedicalcenter.org",
    "phone": "858-555-2022",
    "zip": "92121",
    "serviceType": "ENT scribe"
  }'
Test in Browser Console:
javascript
fetch('http://localhost:3000/verify-lead', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    name: 'Dr Hailey Moore',
    email: 'hmoore@scrippsmedicalcenter.org',
    phone: '858-555-2022',
    zip: '92121',
    serviceType: 'ENT scribe'
  })
})
.then(r => r.json())
.then(console.log);
🔧 Development
Development mode: npm run dev

Create .env file for environment variables

