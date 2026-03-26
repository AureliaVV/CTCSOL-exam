import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ExamSession, UserAnswer, ExamMode } from '../types/index';
import { questions, examPapers } from '../data/questions';

interface ExamState {
  currentSession: ExamSession | null;
  currentQuestionIndex: number;
  history: ExamSession[];
  startExam: (paperId: string, mode: ExamMode) => void;
  answerQuestion: (questionId: string, answer: string | string[], timeSpent?: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  submitExam: () => void;
  clearSession: () => void;
  getPaper: (paperId: string) => typeof examPapers[0] | undefined;
  getQuestions: (paperId: string) => typeof questions;
}

export const useExamStore = create<ExamState>()(
  persist(
    (set, get) => ({
      currentSession: null,
      currentQuestionIndex: 0,
      history: [],

      getPaper: (paperId: string) => examPapers.find(p => p.id === paperId),

      getQuestions: (paperId: string) => {
        const paper = examPapers.find(p => p.id === paperId);
        if (!paper) return [];
        return questions.filter(q => paper.questionIds.includes(q.id));
      },

      startExam: (paperId: string, mode: ExamMode) => {
        const paper = examPapers.find(p => p.id === paperId);
        if (!paper) return;

        const newSession: ExamSession = {
          paperId,
          mode,
          startTime: Date.now(),
          answers: paper.questionIds.map(id => ({
            questionId: id,
            answer: '',
          })),
          submitted: false,
        };

        set({
          currentSession: newSession,
          currentQuestionIndex: 0,
        });
      },

      answerQuestion: (questionId: string, answer: string | string[], timeSpent?: number) => {
        const { currentSession } = get();
        if (!currentSession) return;

        const updatedAnswers = currentSession.answers.map(a =>
          a.questionId === questionId
            ? { ...a, answer, timeSpent }
            : a
        );

        set({
          currentSession: { ...currentSession, answers: updatedAnswers },
        });
      },

      nextQuestion: () => {
        const { currentSession, currentQuestionIndex, getPaper } = get();
        if (!currentSession) return;

        const paper = getPaper(currentSession.paperId);
        if (!paper) return;

        if (currentQuestionIndex < paper.questionIds.length - 1) {
          set({ currentQuestionIndex: currentQuestionIndex + 1 });
        }
      },

      prevQuestion: () => {
        const { currentQuestionIndex } = get();
        if (currentQuestionIndex > 0) {
          set({ currentQuestionIndex: currentQuestionIndex - 1 });
        }
      },

      submitExam: () => {
        const { currentSession, getQuestions } = get();
        if (!currentSession) return;

        const examQuestions = getQuestions(currentSession.paperId);
        let correctCount = 0;

        const gradedAnswers = currentSession.answers.map(a => {
          const question = examQuestions.find(q => q.id === a.questionId);
          if (!question) return { ...a, isCorrect: false };

          let isCorrect = false;
          if (Array.isArray(question.answer)) {
            // 多选判断
            const userAnswer = Array.isArray(a.answer) ? a.answer : [a.answer];
            isCorrect =
              userAnswer.length === question.answer.length &&
              userAnswer.every(ans => question.answer.includes(ans));
          } else if (question.type === 'short' || question.type === 'fill') {
            // 简答与填空使用模糊匹配
            const userAns = String(a.answer || '').trim().toLowerCase();
            const correctAns = String(question.answer || '').trim().toLowerCase();
            isCorrect = userAns === correctAns;
          } else {
            // 单选、判断
            isCorrect = String(a.answer) === String(question.answer);
          }

          if (isCorrect) correctCount++;

          return { ...a, isCorrect };
        });

        const score = Math.round((correctCount / examQuestions.length) * 100);

        const submittedSession = {
          ...currentSession,
          answers: gradedAnswers,
          submitted: true,
          score,
        };

        set({
          currentSession: submittedSession,
          history: [...get().history, submittedSession],
        });
      },

      clearSession: () => {
        set({
          currentSession: null,
          currentQuestionIndex: 0,
        });
      },
    }),
    {
      name: 'exam-storage',
    }
  )
);
