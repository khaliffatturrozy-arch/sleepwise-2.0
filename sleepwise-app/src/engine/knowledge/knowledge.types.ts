/**
 * Knowledge Engine types for the SleepWise health intelligence platform.
 * Defines queries, records, and search results for the knowledge base.
 */

export type KnowledgeQueryType = 'variable' | 'domain' | 'evidence' | 'recommendation' | 'citation' | 'rule';

export interface KnowledgeQuery {
  type: KnowledgeQueryType;
  filters?: Record<string, unknown>;
  includeRelated: boolean;
}

export interface KnowledgeRecord {
  id: string;
  type: KnowledgeQueryType;
  metadata: Record<string, unknown>;
}

export interface KnowledgeSearchResult {
  records: KnowledgeRecord[];
  totalCount: number;
  queryTime: number;
}
