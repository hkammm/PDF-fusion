
/**
 * BACKEND IMPLEMENTATION (EXPRESS)
 * PDF Fusion Backend Server
 * Handles: PDF uploads, storage, merging with custom separators, and downloads
 */

import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { fileURLToPath } from 'url';

// === CONFIGURATION ===
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3001;
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const ALLOWED_MIME_TYPES = ['application/pdf'];

// === APP SETUP ===
const app = express();

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// === MIDDLEWARE ===
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());
app.use(express.static('public')); // Serve static files if needed

// === MULTER CONFIGURATION ===
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueId = uuidv4();
    cb(null, `${uniqueId}.pdf`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter: (req, file, cb) => {
    if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  }
});

// === IN-MEMORY DATABASE ===
// In production, use MongoDB, PostgreSQL, etc.
let pdfDatabase: Array<{
  id: string;
  filename: string;
  originalName: string;
  size: number;
  uploadDate: string;
}> = [];

// === API ENDPOINTS ===

// 1. Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 2. Upload PDFs
app.post('/upload', upload.array('pdfs', 10), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const files = req.files as Express.Multer.File[];
    const results = files.map(file => {
      const pdfEntry = {
        id: file.filename.replace('.pdf', ''),
        filename: file.filename,
        originalName: file.originalname,
        size: file.size,
        uploadDate: new Date().toISOString()
      };
      pdfDatabase.push(pdfEntry);
      return pdfEntry;
    });

    res.status(201).json(results);
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload files' });
  }
});

// 3. Get all PDFs
app.get('/pdfs', (req, res) => {
  try {
    res.json(pdfDatabase);
  } catch (error) {
    console.error('Fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch PDFs' });
  }
});

// 4. Delete a PDF
app.delete('/pdfs/:id', (req, res) => {
  try {
    const { id } = req.params;
    const pdfIndex = pdfDatabase.findIndex(pdf => pdf.id === id);

    if (pdfIndex === -1) {
      return res.status(404).json({ error: 'PDF not found' });
    }

    const pdf = pdfDatabase[pdfIndex];
    const filePath = path.join(UPLOADS_DIR, pdf.filename);

    // Delete file from disk
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Remove from database
    pdfDatabase.splice(pdfIndex, 1);

    res.json({ message: 'PDF deleted successfully', id });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: 'Failed to delete PDF' });
  }
});

// 5. Merge PDFs
app.post('/merge', async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Invalid merge request' });
    }

    const mergedPdf = await PDFDocument.create();
    const helveticaBold = await mergedPdf.embedFont(StandardFonts.HelveticaBold);
    const helvetica = await mergedPdf.embedFont(StandardFonts.Helvetica);

    for (const item of items) {
      if (item.type === 'PDF') {
        const filePath = path.join(UPLOADS_DIR, `${item.pdfId}.pdf`);

        if (!fs.existsSync(filePath)) {
          console.warn(`PDF file not found: ${filePath}`);
          continue;
        }

        try {
          const pdfBytes = fs.readFileSync(filePath);
          const externalPdf = await PDFDocument.load(pdfBytes);
          const copiedPages = await mergedPdf.copyPages(
            externalPdf,
            externalPdf.getPageIndices()
          );
          copiedPages.forEach(page => mergedPdf.addPage(page));
        } catch (err) {
          console.error(`Failed to process PDF ${item.pdfId}:`, err);
        }
      } else if (item.type === 'SEPARATOR') {
        try {
          const config = item.separatorConfig || {};
          const page = mergedPdf.addPage([595.28, 841.89]); // A4 size
          const { width, height } = page.getSize();

          const font = config.isBold ? helveticaBold : helvetica;
          const text = (config.text || '---').toString();
          const fontSize = Math.min(Math.max(config.fontSize || 24, 12), 72);

          const lines = text.split('\n');
          const lineHeight = fontSize * 1.2;
          const totalHeight = lines.length * lineHeight;
          const startY = (height + totalHeight) / 2 - lineHeight;

          lines.forEach((line, i) => {
            const trimmed = (line || ' ').toString();
            const textWidth = font.widthOfTextAtSize(trimmed, fontSize);
            const x = (width - textWidth) / 2;
            const y = startY - i * lineHeight;
            page.drawText(trimmed, {
              x,
              y,
              size: fontSize,
              font,
              color: rgb(0.1, 0.1, 0.1)
            });
          });
        } catch (err) {
          console.error('Failed to add separator:', err);
        }
      }
    }

    const mergedPdfBytes = await mergedPdf.save();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="merged.pdf"');
    res.send(Buffer.from(mergedPdfBytes));
  } catch (error) {
    console.error('Merge error:', error);
    res.status(500).json({ error: 'Failed to merge PDFs' });
  }
});

// 6. Download PDF
app.get('/download/:filename', (req, res) => {
  try {
    const { filename } = req.params;
    const filePath = path.join(UPLOADS_DIR, filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found' });
    }

    res.download(filePath);
  } catch (error) {
    console.error('Download error:', error);
    res.status(500).json({ error: 'Failed to download file' });
  }
});

// === ERROR HANDLING ===
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error'
  });
});

// === START SERVER ===
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  PDF FUSION SERVER                     ║
║  Running on http://localhost:${PORT}  ║
║  Frontend: http://localhost:3000       ║
║  Uploads Dir: ${UPLOADS_DIR}
╚════════════════════════════════════════╝
  `);
});
