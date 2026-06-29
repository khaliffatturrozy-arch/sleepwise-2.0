import { useQuery } from '@tanstack/react-query';

interface KnowledgeRecord {
  id: string;
  title: string;
  content: string;
  category: string;
  relevanceScore: number;
}

async function fetchKnowledge(query: string): Promise<KnowledgeRecord[]> {
  void query;
  // TODO: implement knowledge base lookup
  return [];
}

/**
 * Search the knowledge base for records matching the query.
 */
export function useKnowledge(query: string) {
  return useQuery<KnowledgeRecord[]>({
    queryKey: ['knowledge', query],
    queryFn: () => fetchKnowledge(query),
    enabled: query.length > 0,
  });
}
