import type { CostSummary } from '@/ai/types';

const COST_PER_TOKEN: Record<string, number> = {
  'gpt-4o': 0.00001,
  'gpt-4o-mini': 0.0000015,
  'gpt-3.5-turbo': 0.000001,
  'claude-3-opus': 0.000015,
  'claude-3-sonnet': 0.000003,
  'claude-3-haiku': 0.00000025,
  'gemini-1.5-pro': 0.0000035,
  'gemini-1.5-flash': 0.0000005,
  'llama3.2:1b': 0,
  'llama3.2:3b': 0,
};

interface CostRecord {
  model: string;
  tokens: number;
  cost: number;
  timestamp: string;
}

export class CostTracker {
  private records: CostRecord[] = [];

  /**
   * Tracks token usage and calculates cost for a given model.
   * @param model - The model identifier
   * @param tokens - Total tokens used
   */
  async track(model: string, tokens: number): Promise<void> {
    const rate = COST_PER_TOKEN[model] ?? 0.000001;
    this.records.push({
      model,
      tokens,
      cost: tokens * rate,
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Gets the cost summary for a specific user.
   * @param userId - The user's unique identifier
   */
  async getCosts(userId: string): Promise<CostSummary> {
    // TODO: Filter records by userId when multi-tenant tracking is implemented
    void userId;
    return this.aggregate(this.records);
  }

  /**
   * Gets the total cost summary across all users.
   */
  async getTotalCosts(): Promise<CostSummary> {
    return this.aggregate(this.records);
  }

  /**
   * Aggregates cost records into a summary.
   */
  private aggregate(records: CostRecord[]): CostSummary {
    const byModel: CostSummary['byModel'] = {};
    let totalTokens = 0;
    let totalCost = 0;

    for (const record of records) {
      totalTokens += record.tokens;
      totalCost += record.cost;

      if (!byModel[record.model]) {
        byModel[record.model] = { tokens: 0, cost: 0 };
      }
      byModel[record.model].tokens += record.tokens;
      byModel[record.model].cost += record.cost;
    }

    return { totalTokens, totalCost, byModel };
  }
}
