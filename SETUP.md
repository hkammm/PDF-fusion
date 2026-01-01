# PDF Fusion - Complete Setup & Configuration Guide

## ✅ Backend Configuration Status

Your PDF Fusion backend is **fully configured and ready to run**!

---

## Quick Start Guide

### 1️⃣ Installation

```bash
npm install
```

### 2️⃣ Start Development Mode

```bash
npm run dev
```

This will automatically start:
- **Frontend:** Vite dev server on `http://localhost:3000`
- **Backend:** Express server on `http://localhost:3001`

### 3️⃣ Verify It's Working

Open your browser and go to:
- Frontend: http://localhost:3000
- Backend Health Check: http://localhost:3001/health

---

## Project Structure

```
pdf-fusion/
├── server-esm.mjs          # Main backend server (ESM module)
├── server.ts               # TypeScript version (for reference)
├── config.ts               # Configuration constants
├── types.ts                # Type definitions
├── api.ts                  # Frontend API client
├── package.json            # Dependencies & scripts
├── tsconfig.json           # TypeScript config
├── vite.config.ts          # Vite config
├── .env                    # Environment variables
├── .env.example            # Environment template
├── docker-compose.yml      # Docker Compose setup
├── Dockerfile              # Docker configuration
├── .gitignore              # Git ignore rules
├── components/             # React components
│   ├── Uploader.tsx
│   ├── Library.tsx
│   └── MergeBuilder.tsx
├── uploads/                # Uploaded PDFs (auto-created)
└── dist/                   # Build output (generated)
```

---

## Available npm Scripts

```bash
# Development
npm run dev          # Start frontend + backend concurrently
npm run server       # Start backend only (http://localhost:3001)
npm run client       # Start frontend only (http://localhost:3000)

# Production
npm run build        # Build frontend for production
npm run preview      # Preview production build

# Utilities
npm run type-check   # Run TypeScript type checking
npm start            # Alias for 'npm run dev'
```

---

## Backend API Reference

### Base URL: `http://localhost:3001`

### 1. Health Check
```
GET /health

Response:
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### 2. Upload PDFs
```
POST /upload
Content-Type: multipart/form-data

Request:
- pdfs: File[] (max 10 files, 50MB each)

Response: 201 Created
[
  {
    "id": "uuid-string",
    "filename": "uuid.pdf",
    "originalName": "my-document.pdf",
    "size": 102400,
    "uploadDate": "2024-01-01T12:00:00.000Z"
  }
]
```

### 3. List All PDFs
```
GET /pdfs

Response: 200 OK
[
  {
    "id": "uuid-string",
    "filename": "uuid.pdf",
    "originalName": "my-document.pdf",
    "size": 102400,
    "uploadDate": "2024-01-01T12:00:00.000Z"
  }
]
```

### 4. Delete PDF
```
DELETE /pdfs/:id

Response: 200 OK
{
  "message": "PDF deleted successfully",
  "id": "uuid-string"
}
```

### 5. Merge PDFs
```
POST /merge
Content-Type: application/json

Request:
{
  "items": [
    {
      "type": "PDF",
      "pdfId": "uuid-string",
      "pdfName": "document.pdf"
    },
    {
      "type": "SEPARATOR",
      "separatorConfig": {
        "text": "Chapter 1",
        "fontSize": 24,
        "isBold": true
      }
    },
    {
      "type": "PDF",
      "pdfId": "another-uuid",
      "pdfName": "another-document.pdf"
    }
  ]
}

Response: 200 OK
[PDF Binary Data - downloads as merged.pdf]
```

### 6. Download PDF
```
GET /download/:filename

Response: 200 OK
[File download]
```

---

## Environment Configuration

### .env File (Automatic)

The `.env` file has been created with default values:

```env
# Backend Configuration
PORT=3001
CORS_ORIGIN=http://localhost:3000

# API Configuration
API_TIMEOUT=30000
MAX_FILE_SIZE=52428800
```

### Custom Configuration

To customize, edit `.env`:

```env
PORT=3002                           # Change backend port
CORS_ORIGIN=https://yourdomain.com # Allow specific frontend origin
```

---

## Features Implemented

✅ **File Upload**
- Multipart form data handling
- PDF validation (MIME type check)
- File size limits (50MB max)
- Unique file naming (UUID)

✅ **PDF Management**
- In-memory database (development)
- File listing with metadata
- File deletion with cleanup
- Persistent file storage

✅ **PDF Merging**
- Combine multiple PDFs
- Insert custom separator pages
- Font customization (normal/bold)
- Text size adjustment (12-72pt)
- A4 page format

✅ **Error Handling**
- Comprehensive error responses
- Detailed logging
- Graceful error messages
- HTTP status codes

✅ **CORS Support**
- Configurable origin
- Credentials support
- Multiple HTTP methods
- Custom headers

---

## File Storage

- **Location:** `./uploads/`
- **Auto-created:** Yes
- **Naming:** UUID.pdf (unique identifiers)
- **Cleanup:** Manual deletion or restart clears database

---

## Development Tips

### Test API Endpoints with cURL

```bash
# Test health
curl http://localhost:3001/health

# List PDFs
curl http://localhost:3001/pdfs

# Upload PDF
curl -X POST -F "pdfs=@path/to/file.pdf" http://localhost:3001/upload

# Merge PDFs (requires JSON)
curl -X POST -H "Content-Type: application/json" \
  -d '{"items":[{"type":"PDF","pdfId":"uuid"}]}' \
  http://localhost:3001/merge
```

### Debug Server Issues

```bash
# Start with verbose logging
NODE_DEBUG=http npm run server

# Check if ports are in use
netstat -ano | findstr :3001
netstat -ano | findstr :3000
```

### Type Checking

```bash
npm run type-check
```

---

## Docker Deployment

### Build Docker Image

```bash
docker build -t pdf-fusion .
```

### Run with Docker Compose

```bash
docker-compose up
```

Access:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

---

## Production Deployment

### Build for Production

```bash
npm run build
```

Output: `dist/` directory with optimized frontend

### Environment for Production

Create production `.env`:

```env
NODE_ENV=production
PORT=3001
CORS_ORIGIN=https://yourdomain.com
```

### Start Production Server

```bash
npm start
```

---

## Next Steps / Future Enhancements

1. **Database Integration**
   - Replace in-memory storage with MongoDB
   - Add persistence for metadata
   - Implement user sessions

2. **Authentication**
   - JWT tokens
   - User accounts
   - Role-based access control

3. **Advanced Features**
   - PDF page reordering
   - PDF rotation
   - Watermarks
   - Compression options

4. **Performance**
   - Redis caching
   - File compression
   - Async processing queues

5. **Monitoring**
   - Structured logging (Winston)
   - Error tracking (Sentry)
   - Performance metrics

---

## Troubleshooting

### Server won't start

```bash
# Check if port is in use
netstat -ano | findstr :3001

# Kill process and restart
# Windows: taskkill /PID <PID> /F
# Mac/Linux: kill -9 <PID>
```

### CORS errors

Check that `CORS_ORIGIN` in `.env` matches your frontend URL:
```env
CORS_ORIGIN=http://localhost:3000  # for local dev
```

### Upload failures

- Ensure file is PDF format (application/pdf)
- File size under 50MB
- `uploads/` directory exists

### Type errors

Run type checking:
```bash
npm run type-check
```

---

## Support

For issues:
1. Check server console for error logs
2. Verify `.env` configuration
3. Check file permissions on `uploads/` directory
4. Ensure all dependencies installed: `npm install`

---

## Summary

✨ **Your PDF Fusion backend is ready!**

```bash
# Run the app
npm run dev

# Access
Frontend: http://localhost:3000
Backend API: http://localhost:3001
```

Happy coding! 🚀
