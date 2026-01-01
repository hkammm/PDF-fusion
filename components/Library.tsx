
import React from 'react';
import { FileText, Plus, Database } from 'lucide-react';
import { StoredPDF } from '../types';

interface LibraryProps {
  pdfs: StoredPDF[];
  onAddToMerge: (pdf: StoredPDF) => void;
  isLoading: boolean;
}

export const Library: React.FC<LibraryProps> = ({ pdfs, onAddToMerge, isLoading }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Database className="w-5 h-5 text-indigo-600" />
        PDF Library
      </h2>

      {isLoading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
        </div>
      ) : pdfs.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-lg p-4">
          <FileText className="w-12 h-12 mb-2 opacity-20" />
          <p>No PDFs uploaded yet</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
          {pdfs.map((pdf) => (
            <div 
              key={pdf.id}
              className="group flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30 transition-all cursor-default"
            >
              <div className="flex flex-col min-w-0 pr-4">
                <span className="text-sm font-semibold truncate text-slate-700">{pdf.originalName}</span>
                <span className="text-xs text-slate-400">
                  {(pdf.size / 1024 / 1024).toFixed(2)} MB • {new Date(pdf.uploadDate).toLocaleDateString()}
                </span>
              </div>
              <button
                onClick={() => onAddToMerge(pdf)}
                className="shrink-0 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-indigo-600 hover:text-white transition-all group-hover:scale-110"
                title="Add to merge sequence"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
