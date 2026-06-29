import { create } from 'zustand';
import type { AssessmentType } from '@/services/assessment-service';

interface SessionState {
  type: AssessmentType | null;
  currentQuestion: number;
  answers: Record<string, unknown>;
  startedAt: string | null;
  setAnswer: (questionId: string, value: unknown) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  reset: () => void;
}

const initialState = {
  type: null as AssessmentType | null,
  currentQuestion: 0,
  answers: {},
  startedAt: null as string | null,
};

export const useSessionStore = create<SessionState>((set) => ({
  ...initialState,
  setAnswer: (questionId, value) =>
    set((state) => ({
      answers: { ...state.answers, [questionId]: value },
    })),
  nextQuestion: () =>
    set((state) => ({ currentQuestion: state.currentQuestion + 1 })),
  previousQuestion: () =>
    set((state) => ({ currentQuestion: Math.max(0, state.currentQuestion - 1) })),
  reset: () => set(initialState),
}));
