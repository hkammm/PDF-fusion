
export interface StoredPDF {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  uploadDate: string;
}

export interface SeparatorConfig {
  text: string;
  fontSize: number;
  isBold: boolean;
}

export type MergeItemType = 'PDF' | 'SEPARATOR';

export interface MergeItem {
  id: string;
  type: MergeItemType;
  pdfId?: string; // Only for type PDF
  pdfName?: string;
  separatorConfig?: SeparatorConfig; // Only for type SEPARATOR
}

export interface MergeRequest {
  items: MergeItem[];
}
