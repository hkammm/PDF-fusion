
# PDF Fusion & Manager

A full-stack PDF management and merging application built with React, Vite, Express, and pdf-lib.

## ✨ Features

- **Upload PDFs** - Upload multiple PDF files with validation
- **Manage PDFs** - View and delete uploaded PDFs
- **Merge PDFs** - Combine PDFs with custom separator pages
- **Custom Separators** - Add formatted text pages between PDFs
- **Download Results** - Get merged PDFs as downloads

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start development servers (frontend + backend)
npm run dev
```

Access the app:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001

## 📚 Documentation

- **[INDEX.md](INDEX.md)** - Start here! Overview and quick guide
- **[SETUP.md](SETUP.md)** - Complete setup and deployment guide
- **[BACKEND.md](BACKEND.md)** - Full API reference and documentation
- **[QUICKSTART.md](QUICKSTART.md)** - Quick command reference
- **[COMPLETION_REPORT.md](COMPLETION_REPORT.md)** - Configuration summary

## 📋 Available Scripts

```bash
npm run dev              # Start frontend + backend
npm run server           # Backend server only (port 3001)
npm run client           # Frontend only (port 3000)
npm run build            # Production build
npm run preview          # Preview production build
npm run type-check       # TypeScript type checking
npm start                # Alias for 'npm run dev'
```

## 🏗️ Architecture

```
Frontend (Port 3000)           Backend (Port 3001)
├─ React + Vite               ├─ Express.js
├─ Uploader component         ├─ File upload (Multer)
├─ PDF Library view           ├─ PDF processing (pdf-lib)
└─ Merge Builder              ├─ File storage
                              └─ API endpoints
```

## 🔌 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Server health check |
| `/pdfs` | GET | List all PDFs |
| `/upload` | POST | Upload PDF files |
| `/pdfs/:id` | DELETE | Delete a PDF |
| `/merge` | POST | Merge PDFs |
| `/download/:filename` | GET | Download file |

## 🔧 Configuration

Edit `.env` file to customize:

```env
PORT=3001                           # Backend port
CORS_ORIGIN=http://localhost:3000   # Frontend origin
API_TIMEOUT=30000                   # Request timeout (ms)
MAX_FILE_SIZE=52428800              # Max file size (50MB)
```

## 🐳 Docker

### Using Docker Compose

```bash
docker-compose up
```

### Manual Docker Build

```bash
docker build -t pdf-fusion .
docker run -p 3000:3000 -p 3001:3001 pdf-fusion
```

## 📦 Technology Stack

### Frontend
- React 19.2.3
- Vite 6.2.0
- TypeScript 5.8.2
- Lucide React (Icons)

### Backend
- Express.js 5.2.1
- Multer 2.0.2 (File uploads)
- pdf-lib 1.17.1 (PDF processing)
- CORS 2.8.5
- UUID 13.0.0

## 📁 Project Structure

```
pdf-fusion/
├── server-esm.mjs           # Backend server
├── api.ts                   # API client
├── config.ts                # Configuration
├── types.ts                 # Type definitions
├── components/              # React components
│   ├── Uploader.tsx
│   ├── Library.tsx
│   └── MergeBuilder.tsx
├── uploads/                 # PDF storage
├── .env                     # Environment config
├── package.json             # Dependencies
├── docker-compose.yml       # Docker setup
└── Dockerfile               # Container config
```

## 🧪 Testing

### Test API with cURL

```bash
# Health check
curl http://localhost:3001/health

# List PDFs
curl http://localhost:3001/pdfs

# Upload PDF
curl -X POST -F "pdfs=@document.pdf" http://localhost:3001/upload
```

## 🚨 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3001
kill -9 <PID>
```

### Dependencies Issue
```bash
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors
Ensure `.env` has correct `CORS_ORIGIN`:
```env
CORS_ORIGIN=http://localhost:3000
```

See [SETUP.md](SETUP.md) for more troubleshooting.

## 📝 Development Tips

- TypeScript: Run `npm run type-check` to validate types
- Backend only: `npm run server` (http://localhost:3001)
- Frontend only: `npm run client` (http://localhost:3000)
- Production: `npm run build` then `npm start`

## 🔐 Security Notes

- File uploads validated (PDF only)
- MIME type checking enabled
- File size limits enforced
- CORS configured
- Input validation on all endpoints

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Start Production Server
```bash
NODE_ENV=production npm start
```

### Deploy with Docker
```bash
docker build -t pdf-fusion .
docker push <registry>/pdf-fusion
```

## 📄 License

See LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

---

**Status:** ✅ Production Ready  
**Version:** 1.0.0  
**Updated:** January 1, 2026

   npx ts-node server.ts
   ```
   The server will start on `http://localhost:3001`.

## Frontend Setup
1. The frontend is built with React, TypeScript, and Tailwind CSS.
2. Install frontend dependencies (if building locally):
   ```bash
   npm install lucide-react pdf-lib
   ```
3. Use `npm start` to run the development server.

## Features
- **Upload**: Secure PDF-only uploads.
- **Library**: Manage your collection of PDFs.
- **Canvas**: Drag-and-drop items to reorder them (reordering is handled by simple up/down controls for maximum stability).
- **Separators**: Insert highly customizable text-based separator pages between documents.
- **Merge**: High-performance backend merging using `pdf-lib`.
