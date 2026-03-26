import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trophy, Clock, Calendar, FileText } from 'lucide-react';
import { useExamStore } from '../store/examStore';
import { examPapers } from '../data/questions';

export const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { history } = useExamStore();

  const historyWithPaper = useMemo(() => {
    return history
      .map(exam => ({
        ...exam,
        paper: examPapers.find(p => p.id === exam.paperId),
        date: new Date(exam.startTime),
      }))
      .sort((a, b) => b.startTime - a.startTime); // 最新的在前
  }, [history]);

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}年${month}月${day}日 ${hours}:${minutes}`;
  };

  if (historyWithPaper.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-6 py-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm">返回首页</span>
            </button>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">暂无考试记录</h2>
          <p className="text-gray-600 mb-6">完成一次考试后，记录将显示在这里</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            开始练习
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">返回首页</span>
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">考试历史</h1>

        <div className="space-y-4">
          {historyWithPaper.map((item, index) => {
            if (!item.paper) return null;

            const correctCount = item.answers.filter(a => a.isCorrect).length;
            const totalQuestions = item.answers.length;
            const modeLabel = item.mode === 'instant' ? '即错即解析模式' : '标准时限模式';

            return (
              <div
                key={index}
                onClick={() => item.paper && navigate(`/result/${item.paper.id}`)}
                className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {item.paper.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(item.date)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{modeLabel}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600">{item.score || '-'}</div>
                    <div className="text-sm text-gray-500">分</div>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-green-500" />
                    <span className="text-gray-700">
                      正确 <span className="font-semibold text-green-600">{correctCount}</span> / {totalQuestions}
                    </span>
                  </div>
                  <div className="text-gray-400">|</div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <FileText className="w-4 h-4" />
                    <span>查看详情</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};
