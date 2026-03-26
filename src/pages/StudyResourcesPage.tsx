import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, TrendingUp, AlertCircle, ExternalLink, Target } from 'lucide-react';

export const StudyResourcesPage: React.FC = () => {
  const navigate = useNavigate();

  const openExternalFile = (filePath: string) => {
    const normalizedPath = filePath.replace(/\\/g, '/');
    window.open(`file:///${normalizedPath}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-gray-600 hover:text-gray-800 mb-4 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            <span className="text-sm font-medium">返回首页</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-800">📚 2026年3月备考资源中心</h1>
          <p className="text-gray-600 mt-2">国际中文教师证书 · 基于历年真题高频考点整理</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Important Notice */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8 rounded">
          <div className="flex">
            <div className="flex-shrink-0">
              <AlertCircle className="h-5 w-5 text-yellow-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                <strong>重要声明：</strong>本页面内容为基于2021-2025年真题高频考点整理的备考资料，仅供复习参考。
                真题命题具有保密性，无法真正预测未来考题。建议结合《国际中文教师证书考试大纲》进行全面复习。
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-blue-600">71</div>
            <div className="text-gray-600">真题题数（2021-2025）</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-green-600">7</div>
            <div className="text-gray-600">核心模块</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-purple-600">100+</div>
            <div className="text-gray-600">重点知识点</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-orange-600">70</div>
            <div className="text-gray-600">模拟练习题</div>
          </div>
        </div>

        {/* Resource Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => openExternalFile('C:/Users/Administrator/WorkBuddy/20260326084208/.workbuddy/artifacts/高频考点分析.md')}
          >
            <div className="flex items-start">
              <div className="bg-blue-100 p-3 rounded-lg mr-4">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">高频考点分析</h3>
                <p className="text-gray-600 mb-4">基于71道真题的统计分析，按出现频率和重要性排序</p>
                <div className="flex items-center text-blue-600">
                  <span className="text-sm font-medium">查看分析报告</span>
                  <ExternalLink className="h-4 w-4 ml-2" />
                </div>
              </div>
            </div>
          </div>

          <div
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => openExternalFile('C:/Users/Administrator/WorkBuddy/20260326084208/.workbuddy/artifacts/2026年模拟练习卷.md')}
          >
            <div className="flex items-start">
              <div className="bg-green-100 p-3 rounded-lg mr-4">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">2026年模拟练习卷</h3>
                <p className="text-gray-600 mb-4">70道题目，完整参考答案和解析</p>
                <div className="flex items-center text-green-600">
                  <span className="text-sm font-medium">查看模拟卷</span>
                  <ExternalLink className="h-4 w-4 ml-2" />
                </div>
              </div>
            </div>
          </div>

          <div
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => openExternalFile('C:/Users/Administrator/WorkBuddy/20260326084208/.workbuddy/artifacts/知识点复习提纲.md')}
          >
            <div className="flex items-start">
              <div className="bg-purple-100 p-3 rounded-lg mr-4">
                <BookOpen className="h-6 w-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">知识点复习提纲</h3>
                <p className="text-gray-600 mb-4">系统化复习框架，包含100+重点知识点</p>
                <div className="flex items-center text-purple-600">
                  <span className="text-sm font-medium">查看复习提纲</span>
                  <ExternalLink className="h-4 w-4 ml-2" />
                </div>
              </div>
            </div>
          </div>

          <div
            className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => openExternalFile('C:/Users/Administrator/WorkBuddy/20260326084208/备考资源.html')}
          >
            <div className="flex items-start">
              <div className="bg-white bg-opacity-20 p-3 rounded-lg mr-4">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white mb-2">完整备考资源整合页面</h3>
                <p className="text-white text-opacity-90 mb-4">所有资源整合到一个网页，支持标签页切换</p>
                <div className="flex items-center text-white">
                  <span className="text-sm font-medium">打开整合页面</span>
                  <ExternalLink className="h-4 w-4 ml-2" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <BookOpen className="h-6 w-6 text-blue-600 mr-2" />
            复习建议
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">30天复习时间分配</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>第1-5天：语言学、词汇语法基础（重中之重）</li>
                <li>第6-10天：中国文化、汉字学</li>
                <li>第11-15天：教学法、教育学基础</li>
                <li>第16-20天：跨文化交际、教学设计</li>
                <li>第21-25天：综合练习、模拟测试</li>
                <li>第26-30天：查漏补缺、考前冲刺</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">答题技巧</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• 认真审题，看清题型要求</li>
                <li>• 排除法应对单选题</li>
                <li>• 多选题宁可少选不要多选</li>
                <li>• 判断题注意"绝对"、"总是"等绝对化表述</li>
                <li>• 填空题注意专业术语的准确性</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Common Mistakes */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <AlertCircle className="h-6 w-6 text-red-600 mr-2" />
            易错点警示
          </h3>
          <div className="space-y-4">
            {[
              { mistake: '混淆"曾经"和"已经"的用法', tip: '曾经强调过去的经历，已经强调动作完成' },
              { mistake: '误认为轻声是第四声', tip: '轻声是特殊的声调现象，不是第四声' },
              { mistake: '多选题盲目多选', tip: '不确定的选项宁可不选，避免倒扣分' },
              { mistake: '忽视理论的实际应用', tip: '注意理解理论与教学实践的结合' },
              { mistake: '混淆"六书"分类', tip: '重点掌握会意、形声的区别' },
              { mistake: '忽略文化差异的细节', tip: '注意高语境与低语境文化的具体表现' },
              { mistake: '答题速度过快', tip: '合理分配时间，单选题每题不超过1分钟' }
            ].map((item, index) => (
              <div key={index} className="flex items-start border-l-4 border-red-400 pl-4">
                <div className="flex-1">
                  <p className="text-red-600 font-medium">{index + 1}. {item.mistake}</p>
                  <p className="text-gray-600 text-sm mt-1">💡 {item.tip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-300">© 2026 国际中文教师证书备考资源中心</p>
          <p className="text-gray-400 text-sm mt-2">基于历年真题高频考点整理，仅供学习参考</p>
        </div>
      </footer>
    </div>
  );
};

export default StudyResourcesPage;
