export type AssessmentType = 'isi' | 'ess' | 'psqi' | 'chronotype' | 'custom';

export interface AssessmentQuestion {
  id: string;
  text: string;
  type: 'scale' | 'multiple_choice' | 'text';
  options?: { label: string; value: number }[];
  required?: boolean;
}

export interface ScoringRule {
  field: string;
  operator: 'sum' | 'average' | 'threshold';
  thresholds?: { min: number; max: number; label: string; severity?: string }[];
}

export interface AssessmentDefinition {
  type: AssessmentType;
  title: string;
  description: string;
  questions: AssessmentQuestion[];
  scoringRules: ScoringRule[];
}

export interface AssessmentResult {
  id: string;
  userId: string;
  type: AssessmentType;
  score: number;
  severity?: string;
  answers: Record<string, unknown>;
  completedAt: string;
}

export class AssessmentService {
  async getAssessment(type: AssessmentType): Promise<AssessmentDefinition> {
    void type;
    throw new Error('TODO: implement getAssessment');
  }

  async scoreAssessment(
    type: AssessmentType,
    answers: Record<string, unknown>
  ): Promise<AssessmentResult> {
    void type;
    void answers;
    throw new Error('TODO: implement scoreAssessment');
  }

  async saveAssessment(userId: string, result: AssessmentResult): Promise<void> {
    void userId;
    void result;
    throw new Error('TODO: implement saveAssessment');
  }

  async getAssessmentHistory(
    userId: string,
    type?: AssessmentType
  ): Promise<AssessmentResult[]> {
    void userId;
    void type;
    throw new Error('TODO: implement getAssessmentHistory');
  }
}
