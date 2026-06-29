/**
 * Evidence Engine types for the SleepWise health intelligence platform.
 * Defines evidence filters, citations, and evidence evaluation structures.
 */

import { EvidenceLevel, DateRange } from '@/engine/types';

export interface EvidenceFilter {
  minLevel: EvidenceLevel;
  types: string[];
  dateRange: DateRange;
}

export interface Citation {
  citationId: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  volume: string;
  issue: string;
  pages: string;
  doi: string;
  pmid: string;
  url: string;
  evidenceLevel: EvidenceLevel;
  abstract: string;
}

export interface EvidenceResult {
  evidenceLevel: EvidenceLevel;
  supportingCitations: Citation[];
  confidenceScore: number;
  summary: string;
}

export interface EvidenceInput {
  claimId: string;
  evidenceFilters?: EvidenceFilter;
}

export interface EvidenceOutput {
  evidenceLevel: EvidenceLevel;
  supportingCitations: Citation[];
  confidenceScore: number;
}
