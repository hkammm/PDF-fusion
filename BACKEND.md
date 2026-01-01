# PDF Fusion - Backend Configuration Guide

## Overview

PDF Fusion is a full-stack application for uploading, managing, and merging PDF files with custom separators.

**Architecture:**
- **Frontend:** React with Vite (Port 3000)
- **Backend:** Express.js server (Port 3001)
- **Database:** In-memory (development) | Production-ready for MongoDB/PostgreSQL

---

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Configure environment (optional, defaults are provided)
cp .env.example .env

# 3. Start both frontend and backend
npm run dev
```

The app will be available at:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start frontend (Vite) and backend (Express) concurrently |
| `npm run server` | Start backend server only |
| `npm run client` | Start frontend development server only |
| `npm run build` | Build frontend for production |
| `npm run preview` | Preview production build |
| `npm run type-check` | Run TypeScript type checking |

---

## API Endpoints

### Health Check
```
GET /health
```
Returns server status.

### Upload PDFs
```
POST /upload
Content-Type: multipart/form-data

Body: 
- pdfs: File[] (up to 10 files, max 50MB each)

Response:
[
  {
    "id": "uuid",
    "filename": "uuid.pdf",
    "originalName": "document.pdf",
    "size": 1024,
    "uploadDate": "2024-01-01T00:00:00Z"
  }
]
```

### Get All PDFs
```
GET /pdfs

Response:
[
  {
    "id": "uuid",
    "filename": "uuid.pdf",
    "originalName": "document.pdf",
    "size": 1024,
    "uploadDate": "2024-01-01T00:00:00Z"
  }
]
```

### Delete PDF
```
DELETE /pdfs/:id

Response:
{
  "message": "PDF deleted successfully",
  "id": "uuid"
}
```

### Merge PDFs
```
POST /merge
Content-Type: application/json

Body:
{
  "items": [
    {
      "type": "PDF",
      "pdfId": "uuid",
      "pdfName": "document.pdf"
    },
    {
      "type": "SEPARATOR",
      "separatorConfig": {
        "text": "Chapter 1",
        "fontSize": 24,
        "isBold": true
      }
    }
  ]
}

Response: PDF Blob (download as merged.pdf)
```

### Download PDF
```
GET /download/:filename

Response: File download
```

---

## Environment Variables

Create a `.env` file in the root directory:

```env
# Backend Configuration
PORT=3001
CORS_ORIGIN=http://localhost:3000

# API Configuration
API_TIMEOUT=30000
MAX_FILE_SIZE=52428800
```

---

## Project Structure

```
pdf-fusion/
├── server.ts           # Express backend server
├── config.ts           # Configuration settings
├── types.ts            # TypeScript type definitions
├── api.ts              # Frontend API client
├── App.tsx             # Main React component
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite configuration
├── .env                # Environment variables
├── .gitignore          # Git ignore rules
├── Dockerfile          # Docker configuration
├── docker-compose.yml  # Docker Compose setup
├── components/         # React components
│   ├── Uploader.tsx
│   ├── Library.tsx
│   └── MergeBuilder.tsx
└── uploads/            # Uploaded PDF files (generated)
```

---

## Development

### Backend Development

The backend is configured with:
- **Express.js:** Web framework
- **Multer:** File upload handling
- **CORS:** Cross-origin resource sharing
- **pdf-lib:** PDF manipulation
- **UUID:** Unique file identification

### Key Features

1. **File Upload:** Drag-and-drop PDF uploads with validation
2. **PDF Storage:** Files stored in `/uploads` directory
3. **PDF Merging:** Combine multiple PDFs with custom separators
4. **Download:** Generate and download merged PDFs
5. **File Management:** Delete uploaded files

### Type Safety

All endpoints are fully typed with TypeScript interfaces defined in `types.ts`.

---

## Deployment

### Docker

```bash
# Build image
docker build -t pdf-fusion .

# Run container
docker run -p 3000:3000 -p 3001:3001 pdf-fusion
```

### Docker Compose

```bash
# Start services
docker-compose up

# Stop services
docker-compose down
```

### Production Build

```bash
# Build for production
npm run build

# Start server
npm start
```

---

## Configuration Reference

### Server Configuration (`config.ts`)

```typescript
export const config = {
  server: {
    port: 3001,
    host: '0.0.0.0',
    env: 'development'
  },
  cors: {
    origin: 'http://localhost:3000',
    credentials: true
  },
  upload: {
    maxFileSize: 50 * 1024 * 1024,  // 50MB
    maxFiles: 10,
    allowedMimeTypes: ['application/pdf']
  },
  pdf: {
    defaultPageSize: [595.28, 841.89],  // A4
    defaultSeparatorFontSize: 24
  }
};
```

---

## Error Handling

All endpoints include comprehensive error handling:
- **400:** Bad request (validation errors)
- **404:** File not found
- **500:** Server errors with detailed logging

---

## Next Steps

1. **Database Integration:** Replace in-memory storage with MongoDB/PostgreSQL
2. **Authentication:** Add user authentication and authorization
3. **File Persistence:** Implement database-backed file metadata storage
4. **Caching:** Add Redis for performance optimization
5. **Logging:** Integrate structured logging (Winston, Pino)
6. **Testing:** Add unit and integration tests
7. **CI/CD:** Set up GitHub Actions for automated deployment

---

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3001 (Windows)
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Or use a different port
PORT=3002 npm run server
```

### CORS Errors
- Ensure `CORS_ORIGIN` environment variable matches frontend URL
- Check browser console for specific CORS error details

### Upload Fails
- Verify file is PDF (application/pdf MIME type)
- Check file size is under 50MB limit
- Ensure `/uploads` directory exists and is writable

### Dependencies Issues
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## Support

For issues or questions, please refer to the project repository or documentation.
