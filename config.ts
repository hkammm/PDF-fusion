/**
 * Server Configuration
 * Central configuration for the PDF Fusion backend
 */

export const config = {
  server: {
    port: parseInt(process.env.PORT || '3001', 10),
    host: '0.0.0.0',
    env: process.env.NODE_ENV || 'development'
  },
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  },
  upload: {
    maxFileSize: 50 * 1024 * 1024, // 50MB
    maxFiles: 10,
    allowedMimeTypes: ['application/pdf'],
    uploadDir: 'uploads'
  },
  pdf: {
    defaultPageSize: [595.28, 841.89], // A4 in points
    defaultSeparatorFontSize: 24,
    minFontSize: 12,
    maxFontSize: 72
  },
  api: {
    timeout: 30000,
    retries: 3
  }
};

export default config;
