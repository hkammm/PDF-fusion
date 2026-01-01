
import React, { useState, useEffect, useCallback } from 'react';
import { 
  FileText, 
  Plus, 
  Trash2, 
  GripVertical, 
  Layers, 
  Info,
  ExternalLink,
  Zap
} from 'lucide-react';
import { Uploader } from './components/Uploader';
import { Library } from './components/Library';
import { MergeBuilder } from './components/MergeBuilder';
import { pdfApi } from './api';
import { StoredPDF, MergeItem } from './types';

const App: React.FC = () => {
  const [storedPdfs, setStoredPdfs] = useState<StoredPDF[]>([]);
  const [mergeItems, setMergeItems] = useState<MergeItem[]>([]);
  const [isLoadingLibrary, setIsLoadingLibrary] = useState(false);
  const [isMerging, setIsMerging] = useState(false);
  const [activeTab, setActiveTab] = useState<'manage' | 'merge'>('manage');

  const fetchLibrary = useCallback(async () => {
    setIsLoadingLibrary(true);
    try {
      const data = await pdfApi.getPdfs();
      setStoredPdfs(data);
    } catch (error) {
      console.error('Failed to load library:', error);
    } finally {
      setIsLoadingLibrary(false);
    }
  }, []);

  useEffect(() => {
    fetchLibrary();
  }, [fetchLibrary]);

  const handleAddToMerge = (pdf: StoredPDF) => {
    const newItem: MergeItem = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'PDF',
      pdfId: pdf.id,
      pdfName: pdf.originalName
    };
    setMergeItems(prev => [...prev, newItem]);
    // Optional: Switch to merge tab on first add
    if (mergeItems.length === 0) setActiveTab('merge');
  };

  const handleMerge = async () => {
    if (mergeItems.length === 0) return;
    
    setIsMerging(true);
    try {
      const blob = await pdfApi.mergePdfs({ items: mergeItems });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `merged_document_${new Date().getTime()}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch (error) {
      alert('Merging failed. Please ensure the backend server is running and accessible.');
    } finally {
      setIsMerging(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight">PDF FUSION</h1>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Premium Workspace</p>
            </div>
          </div>
          
          <nav className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('manage')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'manage' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Upload & Library
            </button>
            <button 
              onClick={() => setActiveTab('merge')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === 'merge' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Merge Canvas
              {mergeItems.length > 0 && (
                <span className="w-5 h-5 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full text-[10px]">
                  {mergeItems.length}
                </span>
              )}
            </button>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              SYSTEM READY
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full min-h-[700px]">
          
          {/* Sidebar / Left Column */}
          <div className="lg:col-span-4 space-y-8 flex flex-col">
            <div className={`${activeTab === 'manage' ? 'block' : 'hidden lg:block'}`}>
              <Uploader onUploadSuccess={fetchLibrary} />
            </div>
            
            <div className={`flex-1 ${activeTab === 'manage' ? 'block' : 'hidden lg:block'}`}>
              <Library 
                pdfs={storedPdfs} 
                onAddToMerge={handleAddToMerge} 
                isLoading={isLoadingLibrary} 
              />
            </div>
          </div>

          {/* Editor / Right Column */}
          <div className={`lg:col-span-8 ${activeTab === 'merge' ? 'block' : 'hidden lg:block'}`}>
            <MergeBuilder 
              items={mergeItems} 
              setItems={setMergeItems} 
              onMerge={handleMerge}
              isMerging={isMerging}
            />
          </div>

        </div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="bg-white border-t border-slate-200 py-3 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 font-medium">
            © 2024 PDF Fusion Pro. High-performance PDF processing engine.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors">
              <Zap className="w-3 h-3" />
              API STATUS
            </a>
            <a href="#" className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors">
              <Info className="w-3 h-3" />
              DOCUMENTATION
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
