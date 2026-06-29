/**
 * PDF Engine types for the SleepWise health intelligence platform.
 * Defines report sections, templates, and PDF generation structures.
 */

import { DateRange } from '@/engine/types';

export interface ReportSection {
  sectionId: string;
  type: 'summary' | 'scores' | 'metrics' | 'assessments' | 'trends' | 'recommendations' | 'clinical';
  title: string;
}

export type ReportTemplate = 'clinical' | 'summary' | 'weekly';

export interface PdfInput {
  userId: string;
  dateRange: DateRange;
  sections: ReportSection[];
  template: ReportTemplate;
}

export interface PdfOutput {
  document: Blob;
  fileName: string;
  pageCount: number;
  generatedAt: string;
}
