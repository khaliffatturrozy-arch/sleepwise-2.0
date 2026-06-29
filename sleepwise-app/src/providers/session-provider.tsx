'use client';

import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { AssessmentType } from '@/services/assessment-service';

interface Session {
  type: AssessmentType | null;
  currentQuestion: number;
  answers: Record<string, unknown>;
}

interface SessionContextValue {
  session: Session;
  setAnswer: (questionId: string, value: unknown) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  resetSession: () => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

interface SessionProviderProps {
  children: ReactNode;
}

export function SessionProvider({ children }: SessionProviderProps) {
  const [session, setSession] = useState<Session>({
    type: null,
    currentQuestion: 0,
    answers: {},
  });

  const setAnswer = useCallback((questionId: string, value: unknown) => {
    setSession((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value },
    }));
  }, []);

  const nextQuestion = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      currentQuestion: prev.currentQuestion + 1,
    }));
  }, []);

  const previousQuestion = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      currentQuestion: Math.max(0, prev.currentQuestion - 1),
    }));
  }, []);

  const resetSession = useCallback(() => {
    setSession({ type: null, currentQuestion: 0, answers: {} });
  }, []);

  return (
    <SessionContext.Provider
      value={{ session, setAnswer, nextQuestion, previousQuestion, resetSession }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSessionContext(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error('useSessionContext must be used within a SessionProvider');
  }
  return ctx;
}
