import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Send } from 'lucide-react';
import { useExamStore } from '../store/examStore';
import { QuestionCard } from '../components/QuestionCard';
import type { ExamMode } from '../types/index';

export const ExamPage: React.FC = () => {
  const { paperId } = useParams<{ paperId: string }>();
  const navigate = useNavigate();
  const {
    currentSession,
    currentQuestionIndex,
    getPaper,
    getQuestions,
    answerQuestion,
    nextQuestion,
    prevQuestion,
    submitExam,
  } = useExamStore();

  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  const paper = paperId ? getPaper(paperId) : null;
  const questionsList = paperId ? getQuestions(paperId) : [];
  const currentQuestion = questionsList[currentQuestionIndex];

  useEffect(() => {
    if (!paper || !currentSession) {
      navigate('/');
      return;
    }

    if (currentSession.mode === 'timed' && !currentSession.submitted) {
      const duration = paper.duration * 60; // 转换为秒
      const elapsed = Math.floor((Date.now() - currentSession.startTime) / 1000);
      setTimeLeft(Math.max(0, duration - elapsed));

      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            submitExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [paper, currentSession]);

  if (!paper || !currentSession || !currentQuestion) {
    return null;
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (answer: string | string[]) => {
    answerQuestion(currentQuestion.id, answer);
  };

  const handleNext = () => {
    if (currentSession.mode === 'instant' && !showExplanation) {
      setShowExplanation(true);
      return;
    }

    if (currentQuestionIndex < questionsList.length - 1) {
      setShowExplanation(false);
      nextQuestion();
    } else {
      submitExam();
      navigate(`/result/${paper.id}`);
    }
  };

  const handleSubmit = () => {
    if (confirm('确定要提交答卷吗？提交后将无法修改答案。')) {
      submitExam();
      navigate(`/result/${paper.id}`);
    }
  };

  const getAnsweredCount = () => {
    return currentSession.answers.filter(a => {
      if (typeof a.answer === 'string') return a.answer.trim() !== '';
      if (Array.isArray(a.answer)) return a.answer.length > 0;
      return false;
    }).length;
  };

  const answeredCount = getAnsweredCount();
  const isInstantMode = currentSession.mode === 'instant';
  const userAnswer = currentSession.answers.find(a => a.questionId === currentQuestion.id)?.answer;

  // 计算当前题目是否正确（仅用于即时模式）
  const isCurrentCorrect = isInstantMode && showExplanation
        ? (() => {
        if (Array.isArray(currentQuestion.answer)) {
          const userArr = Array.isArray(userAnswer) ? userAnswer : [userAnswer].filter(Boolean);
          return userArr.length === currentQuestion.answer.length &&
                 userArr.every(ans => currentQuestion.answer.includes(ans));
        }
        return String(userAnswer || '') === String(currentQuestion.answer);
      })()
    : undefined;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                if (confirm('确定要退出考试吗？当前答题进度将不会保存。')) {
                  navigate('/');
                }
              }}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm">退出</span>
            </button>

            <div className="flex items-center gap-6">
              {currentSession.mode === 'timed' && !currentSession.submitted && (
                <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                  timeLeft < 300 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-700'
                }`}>
                  <Send className="w-4 h-4" />
                  <span className="font-mono font-medium">{formatTime(timeLeft)}</span>
                </div>
              )}

              <div className="text-sm text-gray-600">
                {answeredCount}/{questionsList.length} 题
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        {/* 进度条 */}
        <div className="mb-6">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / questionsList.length) * 100}%` }}
            />
          </div>
          <div className="mt-2 text-sm text-gray-600">
            第 {currentQuestionIndex + 1} / {questionsList.length} 题
          </div>
        </div>

        {/* 题目卡片 */}
        <QuestionCard
          question={currentQuestion}
          userAnswer={userAnswer}
          showAnswer={isInstantMode ? showExplanation : currentSession.submitted}
          isCorrect={isCurrentCorrect}
          onChange={handleAnswerChange}
          disabled={currentSession.submitted || (isInstantMode && showExplanation)}
        />

        {/* 导航按钮 */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={prevQuestion}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
            上一题
          </button>

          {currentQuestionIndex === questionsList.length - 1 ? (
            <button
              onClick={() => isInstantMode ? handleSubmit() : handleSubmit()}
              className="flex items-center gap-2 px-8 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              <Send className="w-5 h-5" />
              提交答卷
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              {isInstantMode && !showExplanation ? '查看解析' : '下一题'}
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* 快速导航 */}
        <div className="mt-8 p-6 bg-white rounded-xl border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">快速导航</h3>
          <div className="grid grid-cols-10 gap-2">
            {questionsList.map((q, index) => {
              const answer = currentSession.answers.find(a => a.questionId === q.id);
              const isAnswered = typeof answer?.answer === 'string'
                ? answer.answer.trim() !== ''
                : Array.isArray(answer?.answer) && answer.answer.length > 0;
              const isCurrent = index === currentQuestionIndex;
              const isCorrect = currentSession.submitted && answer?.isCorrect;

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setShowExplanation(false);
                    // 使用导航到该题需要通过修改 store，这里简化处理
                  }}
                  className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                    isCurrent
                      ? 'bg-blue-600 text-white'
                      : currentSession.submitted
                        ? isCorrect
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                        : isAnswered
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};
