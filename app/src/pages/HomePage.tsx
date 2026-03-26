import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Clock, FileText, BookOpen, Trophy, GraduationCap, Target, ArrowRight } from 'lucide-react';
import { examPapers } from '../data/questions';
import { useExamStore } from '../store/examStore';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { history } = useExamStore();

  const startExam = (paperId: string) => {
    navigate(`/mode-select/${paperId}`);
  };

  const getRecentExam = () => {
    if (history.length === 0) return null;
    const lastExam = history[history.length - 1];
    const paper = examPapers.find(p => p.id === lastExam.paperId);
    return { paper, exam: lastExam };
  };

  const recentExam = getRecentExam();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* 头部 */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">国际中文教师证书真题演练</h1>
              <p className="text-xs text-gray-500">教育部中外语言交流合作中心 · 历年真题</p>
            </div>
          </div>
          {recentExam && (
            <button
              onClick={() => navigate('/review')}
              className="flex items-center gap-2 px-4 py-2 text-sm text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <Trophy className="w-4 h-4" />
              查看历史
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* 欢迎区域 */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            准备好挑战了吗？
          </h2>
          <p className="text-gray-600 max-w-2xl">
            汇集历年《国际中文教师证书》考试真题，支持即错即解析模式和标准时限模拟考试模式。
            系统练习，查漏补缺，助您轻松通过考试！
          </p>
        </div>

        {/* 最近成绩 */}
        {recentExam && (
          <div className="mb-10 p-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl text-white">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-5 h-5" />
                  <span className="font-semibold">最近一次考试</span>
                </div>
                <h3 className="text-2xl font-bold mb-1">{recentExam.paper?.title}</h3>
                <p className="text-white/80 text-sm">
                  {recentExam.exam.submitted && `得分：${recentExam.exam.score} 分`}
                </p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold">{recentExam.exam.score || '-'}</div>
                <div className="text-white/70 text-sm">分</div>
              </div>
            </div>
          </div>
        )}

        {/* 题库列表 */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-semibold text-gray-900">历年真题</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {examPapers.map((paper) => {
              const paperHistory = history.filter(h => h.paperId === paper.id);
              const bestScore = paperHistory.length > 0
                ? Math.max(...paperHistory.map(h => h.score || 0))
                : null;

              return (
                <div
                  key={paper.id}
                  className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                        {paper.year}年
                      </span>
                    </div>
                    {bestScore !== null && (
                      <div className="flex items-center gap-1 text-sm">
                        <Trophy className="w-4 h-4 text-amber-500" />
                        <span className="font-semibold text-gray-700">最佳：{bestScore}分</span>
                      </div>
                    )}
                  </div>

                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    {paper.title}
                  </h4>

                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                    <Clock className="w-4 h-4" />
                    <span>标准时长：{paper.duration} 分钟</span>
                  </div>

                  <button
                    onClick={() => startExam(paper.id)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    开始答题
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 特性说明 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-green-50 rounded-xl border border-green-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <Play className="w-5 h-5 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900">即错即解析模式</h4>
            </div>
            <p className="text-gray-600 text-sm">
              答完每题后立即显示答案和详细解析，边练边学，快速巩固知识点。
            </p>
          </div>

          <div className="p-6 bg-purple-50 rounded-xl border border-purple-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900">标准时限模式</h4>
            </div>
            <p className="text-gray-600 text-sm">
              模拟真实考试场景，在标准时间内完成答题，提交后统一批阅讲题。
            </p>
          </div>
        </div>
      </main>

      {/* 底部 */}
      <footer className="bg-white border-t border-gray-100 mt-16">
        <div className="max-w-5xl mx-auto px-6 py-6 text-center text-sm text-gray-500">
          <p>国际中文教师证书真题演练系统 · 帮助您高效备考</p>
        </div>
      </footer>
    </div>
  );
};
