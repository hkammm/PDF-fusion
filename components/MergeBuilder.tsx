
import React, { useState } from 'react';
import { 
  GripVertical, 
  Trash2, 
  PlusSquare, 
  FileText, 
  FileCode, 
  Download, 
  Settings2,
  ChevronUp,
  ChevronDown
} from 'lucide-react';
import { MergeItem, SeparatorConfig } from '../types';

interface MergeBuilderProps {
  items: MergeItem[];
  setItems: React.Dispatch<React.SetStateAction<MergeItem[]>>;
  onMerge: () => void;
  isMerging: boolean;
}

export const MergeBuilder: React.FC<MergeBuilderProps> = ({ 
  items, 
  setItems, 
  onMerge, 
  isMerging 
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newItems = [...items];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= items.length) return;
    
    [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
    setItems(newItems);
  };

  const addSeparator = (afterIndex: number) => {
    const newSeparator: MergeItem = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'SEPARATOR',
      separatorConfig: {
        text: 'Chapter / Section',
        fontSize: 36,
        isBold: true
      }
    };
    const newItems = [...items];
    newItems.splice(afterIndex + 1, 0, newSeparator);
    setItems(newItems);
    setEditingId(newSeparator.id);
  };

  const updateSeparator = (id: string, config: Partial<SeparatorConfig>) => {
    setItems(prev => prev.map(item => {
      if (item.id === id && item.separatorConfig) {
        return {
          ...item,
          separatorConfig: { ...item.separatorConfig, ...config }
        };
      }
      return item;
    }));
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Settings2 className="w-5 h-5 text-emerald-600" />
          Merge Sequence
        </h2>
        <div className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded">
          {items.length} Items
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
        <div className="mb-3 flex items-center justify-center">
          <button
            onClick={() => addSeparator(-1)}
            className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-3 py-1 rounded-full border border-emerald-200"
          >
            <PlusSquare className="w-3 h-3 inline-block mr-1" />
            ADD SEPARATOR
          </button>
        </div>
        {items.length === 0 ? (
          <div className="h-40 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-lg">
            <PlusSquare className="w-12 h-12 mb-2 opacity-20" />
            <p className="text-sm">Add items from the library to start</p>
            <button
              onClick={() => addSeparator(-1)}
              className="mt-3 bg-emerald-100 text-emerald-700 text-[10px] font-bold px-3 py-1 rounded-full border border-emerald-200"
            >
              ADD SEPARATOR
            </button>
          </div>
        ) : (
          items.map((item, index) => (
            <div key={item.id} className="relative">
              <div className={`p-4 rounded-xl border-2 transition-all ${
                item.type === 'PDF' 
                ? 'bg-white border-slate-100 hover:border-blue-200' 
                : 'bg-emerald-50 border-emerald-100 hover:border-emerald-200'
              }`}>
                <div className="flex items-center gap-3">
                  <div className="flex flex-col gap-1">
                    <button 
                      onClick={() => moveItem(index, 'up')} 
                      disabled={index === 0}
                      className="p-1 hover:bg-slate-200 rounded disabled:opacity-30"
                    >
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button 
                      onClick={() => moveItem(index, 'down')} 
                      disabled={index === items.length - 1}
                      className="p-1 hover:bg-slate-200 rounded disabled:opacity-30"
                    >
                      <ChevronDown className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="flex-1 flex items-center gap-3 min-w-0">
                    {item.type === 'PDF' ? (
                      <>
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold truncate text-slate-800">{item.pdfName}</p>
                          <p className="text-[10px] uppercase font-bold text-slate-400">PDF Document</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center shrink-0">
                          <FileCode className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <input 
                            value={item.separatorConfig?.text}
                            onChange={(e) => updateSeparator(item.id, { text: e.target.value })}
                            className="w-full bg-transparent border-none focus:ring-0 p-0 text-sm font-bold text-emerald-800 placeholder:text-emerald-300"
                            placeholder="Enter separator text..."
                          />
                          <div className="flex items-center gap-3 mt-1">
                            <label className="flex items-center gap-1 cursor-pointer">
                              <span className="text-[10px] font-bold text-emerald-600/60">SIZE</span>
                              <input 
                                type="number"
                                value={item.separatorConfig?.fontSize}
                                onChange={(e) => updateSeparator(item.id, { fontSize: parseInt(e.target.value) || 12 })}
                                className="w-12 bg-white/50 border border-emerald-200 rounded px-1 py-0.5 text-[10px] font-bold"
                              />
                            </label>
                            <label className="flex items-center gap-1 cursor-pointer">
                              <input 
                                type="checkbox"
                                checked={item.separatorConfig?.isBold}
                                onChange={(e) => updateSeparator(item.id, { isBold: e.target.checked })}
                                className="rounded text-emerald-600 focus:ring-emerald-500 w-3 h-3"
                              />
                              <span className="text-[10px] font-bold text-emerald-600/60">BOLD</span>
                            </label>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <button 
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add Separator Insertion Point */}
              <div className="group h-4 flex items-center justify-center relative">
                <div className="absolute w-full h-[1px] bg-slate-100 group-hover:bg-emerald-200 transition-colors" />
                <button
                  onClick={() => addSeparator(index)}
                  className="relative z-10 opacity-0 group-hover:opacity-100 bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1 transform transition-all hover:scale-105"
                >
                  <PlusSquare className="w-3 h-3" />
                  INSERT SEPARATOR
                </button>
              </div>
            </div>
          ))
        )}
        <div className="mt-4 flex items-center justify-center">
          <button
            onClick={() => addSeparator(items.length - 1)}
            className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-3 py-1 rounded-full border border-emerald-200"
          >
            <PlusSquare className="w-3 h-3 inline-block mr-1" />
            ADD SEPARATOR
          </button>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-slate-100">
        <button
          onClick={onMerge}
          disabled={items.length === 0 || isMerging}
          className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-200 ${
            items.length === 0 || isMerging
            ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
            : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]'
          }`}
        >
          {isMerging ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Download className="w-5 h-5" />
          )}
          {isMerging ? 'Processing Fusion...' : 'Generate & Download PDF'}
        </button>
      </div>
    </div>
  );
};
