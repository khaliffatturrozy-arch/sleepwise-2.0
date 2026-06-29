import * as fs from 'fs/promises';
import * as path from 'path';
import { KnowledgeFile } from './types';

const KNOWLEDGE_BASE = path.resolve(__dirname, '.');

export class KnowledgeLoader {
  private cache = new Map<string, KnowledgeFile<unknown>>();
  private fileIndex: string[] = [];

  async loadAll(): Promise<void> {
    const files = await this.discoverFiles();
    for (const filePath of files) {
      await this.loadFile(filePath);
    }
  }

  async discoverFiles(): Promise<string[]> {
    const results: string[] = [];
    const dirs = [
      'variables', 'domains', 'relationships', 'evidence',
      'citations', 'recommendations', 'body-impact', 'rules',
      'confidence', 'journal'
    ];

    for (const dir of dirs) {
      const dirPath = path.join(KNOWLEDGE_BASE, dir);
      try {
        const entries = await fs.readdir(dirPath);
        for (const entry of entries) {
          if (entry.endsWith('.json')) {
            results.push(path.join(dirPath, entry));
          }
        }
      } catch {
        continue;
      }
    }
    this.fileIndex = results;
    return results;
  }

  private async loadFile(filePath: string): Promise<void> {
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      const data = JSON.parse(content) as KnowledgeFile<unknown>;
      const fileId = data.metadata?.fileId ?? path.basename(filePath, '.json');
      this.cache.set(fileId, data);
    } catch (err) {
      console.error(`Failed to load knowledge file: ${filePath}`, err);
    }
  }

  get<T>(fileId: string): T[] {
    const file = this.cache.get(fileId);
    if (!file) return [];
    return file.records as T[];
  }

  query<T>(fileId: string, predicate: (record: T) => boolean): T[] {
    return this.get<T>(fileId).filter(predicate);
  }

  async reload(fileId?: string): Promise<void> {
    if (fileId) {
      this.cache.delete(fileId);
      const filePath = this.fileIndex.find(f => f.includes(fileId));
      if (filePath) await this.loadFile(filePath);
    } else {
      this.cache.clear();
      await this.loadAll();
    }
  }
}

export const knowledgeLoader = new KnowledgeLoader();
