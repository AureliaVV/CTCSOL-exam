import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Play, Clock, Lightbulb, FileText, XCircle } from 'lucide-react';
import { useExamStore } from '../store/examStore';
import { examPapers } from '../data/questions';

export const ModeSelectPage: React.FC = () => {
  const navigate = useNavigate();
  const { paperId } = useParams<{ paperId: string }>();
  const { startExam } = useExamStore();

  const paper = paperId ? examPapers.find(p => p.id === paperId) : null;

  const handleStartExam = (mode: 'instant' | 'timed') => {
    if (!paper) return;
    startExam(paper.id, mode);
    navigate(`/exam/${paper.id}`);
  };

  if (!paper) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <XCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">试卷未找到</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            返回首页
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
        {/* 试卷信息 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-6 h-6 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">{paper.title}</h1>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-5 h-5" />
            <span>标准时长：{paper.duration} 分钟</span>
          </div>
        </div>

        {/* 选择模式 */}
        <h2 className="text-xl font-semibold text-gray-900 mb-6">选择答题模式</h2>

        <div className="space-y-6">
          {/* 即错即解析模式 */}
          <button
            onClick={() => handleStartExam('instant')}
            className="w-full bg-white rounded-2xl shadow-sm border-2 border-gray-100 hover:border-green-300 hover:shadow-md transition-all p-8 text-left group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
                <Lightbulb className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  即错即解析模式
                </h3>
                <p className="text-gray-600 mb-4">
                  每答完一题立即显示答案和详细解析，边练边学，适合知识点查漏补缺。
                </p>
                <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                  <Play className="w-4 h-4" />
                  开始练习
                </div>
              </div>
            </div>
          </button>

          {/* 标准时限模式 */}
          <button
            onClick={() => handleStartExam('timed')}
            className="w-full bg-white rounded-2xl shadow-sm border-2 border-gray-100 hover:border-purple-300 hover:shadow-md transition-all p-8 text-left group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-purple-200 transition-colors">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  标准时限模式
                </h3>
                <p className="text-gray-600 mb-4">
                  模拟真实考试环境，在标准时间（{paper.duration} 分钟）内完成所有题目，提交后统一批阅讲题。
                </p>
                <div className="flex items-center gap-2 text-sm text-purple-600 font-medium">
                  <Play className="w-4 h-4" />
                  开始考试
                </div>
              </div>
            </div>
          </button>
        </div>
      </main>
    </div>
  );
};
