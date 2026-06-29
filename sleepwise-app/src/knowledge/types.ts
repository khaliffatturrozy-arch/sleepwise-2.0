export interface KnowledgeFile<T> {
  metadata: KnowledgeMetadata;
  records: T[];
}

export interface KnowledgeMetadata {
  fileId: string;
  version: string;
  lastUpdated: string;
  schema: string;
  description: string;
  totalRecords: number;
}

export interface ValidationResult {
  fileId: string;
  valid: boolean;
  errors: string[];
  warnings: string[];
  schemaId: string;
  timestamp: string;
}
