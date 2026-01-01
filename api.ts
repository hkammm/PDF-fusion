
import { StoredPDF, MergeRequest } from './types';

const BASE_URL = 'http://localhost:3001'; // Default for local dev

export const pdfApi = {
  async uploadPdfs(files: File[]): Promise<StoredPDF[]> {
    const formData = new FormData();
    files.forEach(file => formData.append('pdfs', file));

    const response = await fetch(`${BASE_URL}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) throw new Error('Failed to upload files');
    return response.json();
  },

  async getPdfs(): Promise<StoredPDF[]> {
    const response = await fetch(`${BASE_URL}/pdfs`);
    if (!response.ok) throw new Error('Failed to fetch PDFs');
    return response.json();
  },

  async mergePdfs(request: MergeRequest): Promise<Blob> {
    const response = await fetch(`${BASE_URL}/merge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });

    if (!response.ok) throw new Error('Failed to merge PDFs');
    return response.blob();
  },

  getDownloadUrl(filename: string): string {
    return `${BASE_URL}/download/${filename}`;
  }
};
