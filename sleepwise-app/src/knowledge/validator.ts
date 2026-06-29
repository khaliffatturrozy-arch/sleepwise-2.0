import { KnowledgeFile, ValidationResult } from './types';

type SchemaValidator = (file: KnowledgeFile<unknown>) => ValidationResult;

const SCHEMA_VALIDATORS: Record<string, SchemaValidator> = {
  'variable-schema-v2': validateVariableSchema,
  'domain-schema-v1': validateDomainSchema,
  'edge-schema-v1': validateEdgeSchema,
  'evidence-schema-v1': validateEvidenceSchema,
  'citation-schema-v1': validateCitationSchema,
  'recommendation-schema-v1': validateRecommendationSchema,
};

export class KnowledgeValidator {
  validate(file: KnowledgeFile<unknown>, schemaId: string): ValidationResult {
    const validator = SCHEMA_VALIDATORS[schemaId];
    const base = this.baseValidation(file);
    if (!base.valid) return base;
    if (validator) {
      const result = validator(file);
      base.errors.push(...result.errors);
      base.warnings.push(...result.warnings);
      base.valid = base.errors.length === 0;
    }
    return base;
  }

  validateAll(files: KnowledgeFile<unknown>[]): ValidationResult[] {
    return files.map(f => this.validate(f, f.metadata?.schema ?? 'unknown'));
  }

  validateCrossReferences(files: KnowledgeFile<unknown>[]): ValidationResult {
    const result: ValidationResult = {
      fileId: 'cross-reference',
      valid: true,
      errors: [],
      warnings: [],
      schemaId: 'cross-ref-v1',
      timestamp: new Date().toISOString(),
    };

    const allRefs = new Set<string>();
    const definedIds = new Set<string>();

    for (const file of files) {
      if (file.metadata) definedIds.add(file.metadata.fileId);
    }

    for (const file of files) {
      for (const record of file.records as Record<string, unknown>[]) {
        this.collectRefs(record, allRefs);
      }
    }

    for (const ref of allRefs) {
      if (!definedIds.has(ref) && !ref.startsWith('SW-')) {
        result.warnings.push(`Reference '${ref}' not found in loaded files`);
      } else if (!definedIds.has(ref) && ref.startsWith('SW-')) {
        result.warnings.push(`Variable reference '${ref}' has no loaded definition`);
      }
    }

    if (result.errors.length > 0) result.valid = false;
    return result;
  }

  private baseValidation(file: KnowledgeFile<unknown>): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];
    if (!file.metadata) errors.push('Missing metadata');
    if (!Array.isArray(file.records)) errors.push('Records must be an array');
    if (file.metadata && file.metadata.totalRecords !== (file.records?.length ?? 0)) {
      warnings.push(`totalRecords (${file.metadata.totalRecords}) !== actual records (${file.records?.length})`);
    }
    return {
      fileId: file.metadata?.fileId ?? 'unknown',
      valid: errors.length === 0,
      errors,
      warnings,
      schemaId: file.metadata?.schema ?? 'unknown',
      timestamp: new Date().toISOString(),
    };
  }

  private collectRefs(obj: Record<string, unknown>, refs: Set<string>): void {
    for (const val of Object.values(obj)) {
      if (typeof val === 'string' && /^SW-[A-Z]{3}-\d{3}$/.test(val)) {
        refs.add(val);
      } else if (Array.isArray(val)) {
        for (const item of val) {
          if (typeof item === 'string' && /^SW-[A-Z]{3}-\d{3}$/.test(item)) {
            refs.add(item);
          } else if (typeof item === 'object' && item !== null) {
            this.collectRefs(item as Record<string, unknown>, refs);
          }
        }
      } else if (typeof val === 'object' && val !== null) {
        this.collectRefs(val as Record<string, unknown>, refs);
      }
    }
  }
}

function validateVariableSchema(file: KnowledgeFile<unknown>): ValidationResult {
  const errors: string[] = [];
  const required = ['variable_id', 'name', 'domain', 'unit', 'description', 'clinical_meaning', 'evidence_ids'];
  for (const record of file.records as Record<string, unknown>[]) {
    for (const field of required) {
      if (!record[field]) errors.push(`Record ${record.variable_id ?? 'unknown'}: missing '${field}'`);
    }
    if (record.direction_of_effect && !['higher_is_better', 'lower_is_better', 'optimal_range'].includes(record.direction_of_effect as string)) {
      errors.push(`Record ${record.variable_id}: invalid direction_of_effect`);
    }
  }
  return {
    fileId: file.metadata.fileId,
    valid: errors.length === 0,
    errors,
    warnings: [],
    schemaId: 'variable-schema-v2',
    timestamp: new Date().toISOString(),
  };
}

function validateDomainSchema(file: KnowledgeFile<unknown>): ValidationResult {
  const errors: string[] = [];
  for (const record of file.records as Record<string, unknown>[]) {
    if (!record.domain_id) errors.push('Missing domain_id');
    if (!record.name) errors.push('Missing name');
  }
  return {
    fileId: file.metadata.fileId,
    valid: errors.length === 0,
    errors,
    warnings: [],
    schemaId: 'domain-schema-v1',
    timestamp: new Date().toISOString(),
  };
}

function validateEdgeSchema(file: KnowledgeFile<unknown>): ValidationResult {
  const errors: string[] = [];
  for (const record of file.records as Record<string, unknown>[]) {
    if (!record.edge_id) errors.push('Missing edge_id');
    if (!record.source_id) errors.push('Missing source_id');
    if (!record.target_id) errors.push('Missing target_id');
    if (!record.relationship) errors.push('Missing relationship');
  }
  return {
    fileId: file.metadata.fileId,
    valid: errors.length === 0,
    errors,
    warnings: [],
    schemaId: 'edge-schema-v1',
    timestamp: new Date().toISOString(),
  };
}

function validateEvidenceSchema(file: KnowledgeFile<unknown>): ValidationResult {
  const errors: string[] = [];
  for (const record of file.records as Record<string, unknown>[]) {
    if (!record.evidence_id) errors.push('Missing evidence_id');
    if (!record.claim) errors.push('Missing claim');
    if (!record.evidence_level) errors.push('Missing evidence_level');
  }
  return {
    fileId: file.metadata.fileId,
    valid: errors.length === 0,
    errors,
    warnings: [],
    schemaId: 'evidence-schema-v1',
    timestamp: new Date().toISOString(),
  };
}

function validateCitationSchema(file: KnowledgeFile<unknown>): ValidationResult {
  const errors: string[] = [];
  for (const record of file.records as Record<string, unknown>[]) {
    if (!record.citation_id) errors.push('Missing citation_id');
    if (!record.title) errors.push('Missing title');
    if (!record.journal) errors.push('Missing journal');
  }
  return {
    fileId: file.metadata.fileId,
    valid: errors.length === 0,
    errors,
    warnings: [],
    schemaId: 'citation-schema-v1',
    timestamp: new Date().toISOString(),
  };
}

function validateRecommendationSchema(file: KnowledgeFile<unknown>): ValidationResult {
  const errors: string[] = [];
  for (const record of file.records as Record<string, unknown>[]) {
    if (!record.recommendation_id) errors.push('Missing recommendation_id');
    if (!record.title) errors.push('Missing title');
    if (!record.category) errors.push('Missing category');
  }
  return {
    fileId: file.metadata.fileId,
    valid: errors.length === 0,
    errors,
    warnings: [],
    schemaId: 'recommendation-schema-v1',
    timestamp: new Date().toISOString(),
  };
}
