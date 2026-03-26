import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trophy, Clock, CheckCircle2, XCircle, RotateCcw, BookOpen, Filter } from 'lucide-react';
import { useExamStore } from '../store/examStore';
import { QuestionCard } from '../components/QuestionCard';
import type { FilterType } from '../types/index';

export const ResultPage: React.FC = () => {
  const { paperId } = useParams<{ paperId: string }>();
  const navigate = useNavigate();
  const { currentSession, getPaper, getQuestions, clearSession, startExam } = useExamStore();

  const [filter, setFilter] = React.useState<FilterType>('all');
  const [selectedQuestionId, setSelectedQuestionId] = React.useState<string>('');

  const paper = paperId ? getPaper(paperId) : null;
  const questionsList = paperId ? getQuestions(paperId) : [];

  if (!paper || !currentSession || !currentSession.submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">未找到考试结果</p>
      </div>
    );
  }

  const correctCount = currentSession.answers.filter(a => a.isCorrect).length;
  const answeredCount = currentSession.answers.filter(a => {
    if (typeof a.answer === 'string') return a.answer.trim() !== '';
    if (Array.isArray(a.answer)) return a.answer.length > 0;
    return false;
  }).length;

  const filteredQuestions = questionsList.filter(q => {
    const answer = currentSession.answers.find(a => a.questionId === q.id);
    if (filter === 'all') return true;
    if (filter === 'correct') return answer?.isCorrect;
    if (filter === 'wrong') return answer && !answer.isCorrect && (typeof answer.answer === 'string' ? answer.answer.trim() !== '' : Array.isArray(answer.answer) && answer.answer.length > 0);
    if (filter === 'unanswered') {
      if (typeof answer?.answer === 'string') return answer.answer.trim() === '';
      if (Array.isArray(answer?.answer)) return answer.answer.length === 0;
      return !answer;
    }
    return true;
  });

  const selectedQuestion = selectedQuestionId
    ? questionsList.find(q => q.id === selectedQuestionId)
    : questionsList[0];

  const handleRestart = () => {
    clearSession();
    startExam(paper.id, currentSession.mode);
    navigate(`/exam/${paper.id}`);
  };

  const handleBackHome = () => {
    clearSession();
    navigate('/');
  };

  const renderFilters = () => {
    const filters: { type: FilterType; label: string; count: number }[] = [
      { type: 'all', label: '全部', count: questionsList.length },
      { type: 'correct', label: '正确', count: correctCount },
      { type: 'wrong', label: '错误', count: answeredCount - correctCount },
      { type: 'unanswered', label: '未答', count: questionsList.length - answeredCount },
    ];

    return (
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {filters.map(f => {
          const isActive = filter === f.type;
          return (
            <button
              key={f.type}
              onClick={() => setFilter(f.type)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <Filter className="w-4 h-4" />
              {f.label}
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                isActive ? 'bg-white/20' : 'bg-gray-100 text-gray-600'
              }`}>
                {f.count}
              </span>
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <button
            onClick={handleBackHome}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">返回首页</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* 成绩统计 */}
        <div className="mb-8 p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-6 h-6" />
                <span className="font-semibold text-lg">考试完成！</span>
              </div>
              <h1 className="text-3xl font-bold mb-2">{paper.title}</h1>
              <p className="text-white/80 text-sm">
                {currentSession.mode === 'instant' ? '即错即解析模式' : '标准时限模式'}
              </p>
            </div>
            <div className="text-right">
              <div className="text-5xl font-bold">{currentSession.score}</div>
              <div className="text-white/70">分</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                <CheckCircle2 className="w-4 h-4" />
                正确
              </div>
              <div className="text-2xl font-bold">{correctCount}</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                <XCircle className="w-4 h-4" />
                错误
              </div>
              <div className="text-2xl font-bold">{answeredCount - correctCount}</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                <Clock className="w-4 h-4" />
                已答
              </div>
              <div className="text-2xl font-bold">{answeredCount}</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                <BookOpen className="w-4 h-4" />
                未答
              </div>
              <div className="text-2xl font-bold">{questionsList.length - answeredCount}</div>
            </div>
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={handleRestart}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            重新考试
          </button>
          <button
            onClick={handleBackHome}
            className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            返回首页
          </button>
        </div>

        {/* 筛选器 */}
        <div className="mb-6">{renderFilters()}</div>

        {/* 题目列表 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧：题目导航 */}
          <div className="lg:col-span-1 space-y-2">
            {filteredQuestions.map((q, index) => {
              const answer = currentSession.answers.find(a => a.questionId === q.id);
              const isSelected = q.id === selectedQuestionId;
              const isCorrect = answer?.isCorrect;
              const isUnanswered = typeof answer?.answer === 'string'
                ? answer.answer.trim() === ''
                : Array.isArray(answer?.answer) && answer.answer.length === 0;

              const cardClass = `p-4 rounded-xl border-2 cursor-pointer transition-all ${
                isSelected
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-100 bg-white hover:border-gray-200'
              }`;

              return (
                <div
                  key={q.id}
                  onClick={() => setSelectedQuestionId(q.id)}
                  className={cardClass}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">
                      第 {index + 1} 题
                    </span>
                    {isCorrect !== undefined && (
                      isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )
                    )}
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">{q.stem}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                      {q.type === 'single' ? '单选' : q.type === 'multiple' ? '多选' : q.type === 'judge' ? '判断' : q.type === 'fill' ? '填空' : '简答'}
                    </span>
                    {isUnanswered && (
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">未答</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 右侧：题目详情 */}
          <div className="lg:col-span-2">
            {selectedQuestion && (
              <QuestionCard
                question={selectedQuestion}
                userAnswer={currentSession.answers.find(a => a.questionId === selectedQuestion.id)?.answer}
                showAnswer={true}
                isCorrect={currentSession.answers.find(a => a.questionId === selectedQuestion.id)?.isCorrect}
                disabled={true}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
