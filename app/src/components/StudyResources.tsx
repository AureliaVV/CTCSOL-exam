import React from 'react';

// 高频考点数据
const highFrequencyTopics = [
  {
    module: '词汇语法',
    count: 12,
    importance: '⭐⭐⭐⭐⭐',
    description: '词语辨析、词性、语法现象',
    priority: 1,
    details: [
      '近义词辨析（如：已经/曾经、关于/对于）',
      '成语及惯用语用法',
      '介词、连词、助词的正确使用',
      '动态助词"着、了、过"的区别',
      '语气助词的语境判断',
      '否定副词与程度副词的搭配'
    ]
  },
  {
    module: '语言学基础',
    count: 11,
    importance: '⭐⭐⭐⭐⭐',
    description: '语音、语序、句法分析',
    priority: 2,
    details: [
      '汉语声调系统（四声、轻声、变调）',
      '声母、韵母的发音特点',
      '汉语语序规则（主谓宾、定状补）',
      '句子成分分析方法',
      '短语结构与功能',
      '句型分类（陈述句、疑问句、祈使句）'
    ]
  },
  {
    module: '中国文化',
    count: 10,
    importance: '⭐⭐⭐⭐⭐',
    description: '传统节日、儒家思想、诗词、书法',
    priority: 3,
    details: [
      '传统节日及习俗（春节、中秋、端午等）',
      '儒家核心思想（仁、义、礼、智、信）',
      '著名诗词名句及作者',
      '书法流派及代表人物',
      '历史人物及朝代顺序',
      '中医、饮食文化等传统文化'
    ]
  },
  {
    module: '教学法',
    count: 8,
    importance: '⭐⭐⭐⭐⭐',
    description: 'CLT、TBLT、TPR等教学方法',
    priority: 4,
    details: [
      '交际教学法（CLT）的核心原则',
      '任务型教学法（TBLT）的实施步骤',
      '全身反应法（TPR）的适用场景',
      '听说教学法的优缺点',
      '教学方法的对比与选择',
      '课堂活动的有效设计'
    ]
  },
  {
    module: '教育学基础',
    count: 7,
    importance: '⭐⭐⭐⭐⭐',
    description: 'Krashen、Vygotsky、学习动机',
    priority: 5,
    details: [
      'Krashen输入假说（i+1理论）',
      'Vygotsky最近发展区理论',
      '学习动机类型及激发策略',
      '认知学习理论与建构主义',
      '个体差异与学习风格',
      '教学目标的制定与评估'
    ]
  },
  {
    module: '汉字学',
    count: 6,
    importance: '⭐⭐⭐⭐',
    description: '六书、造字法、象形字',
    priority: 6,
    details: [
      '六书分类（象形、指事、会意、形声、转注、假借）',
      '常用字的造字法分析',
      '笔画顺序与笔顺规则',
      '偏旁部首的分类与功能',
      '形声字的声旁与形旁',
      '汉字演变的历史过程'
    ]
  },
  {
    module: '跨文化交际',
    count: 5,
    importance: '⭐⭐⭐⭐',
    description: '文化维度、文化适应、语用失误',
    priority: 7,
    details: [
      'Hofstede文化维度理论',
      '高语境与低语境文化差异',
      '文化适应理论与阶段',
      '语用失误的典型案例',
      '非语言交际的差异',
      '跨文化交际能力的培养'
    ]
  }
];

// 模拟练习卷样题
const sampleQuestions = [
  {
    id: 1,
    type: '单选题',
    question: '下列词语中，"曾经"和"已经"用法正确的是：',
    options: ['A. 我曾经去过北京，已经十年了', 'B. 我已经去过北京，曾经十年了', 'C. 我曾经去过北京，已经回来了', 'D. 我已经去过北京，曾经回来了'],
    answer: 'A',
    explanation: '"曾经"表示过去有过某种经历，"已经"表示动作完成并持续到说话时。A句中"曾经"表示去过北京的经历，"已经"表示距离上次去已经十年了，用法正确。'
  },
  {
    id: 2,
    type: '单选题',
    question: '下列关于汉语声调的说法，正确的是：',
    options: ['A. 轻声是第四声', 'B. 汉语只有四个声调', 'C. 声调具有区别意义的作用', 'D. 轻声没有实际意义'],
    answer: 'C',
    explanation: '汉语声调具有区别意义的作用，不同的声调可以改变词的意义。A错，轻声不是第四声；B错，汉语除四个基本声调外，还有轻声；D错，轻声也有语法和意义功能。'
  },
  {
    id: 3,
    type: '多选题',
    question: '儒家"五常"指的是：',
    options: ['A. 仁', 'B. 义', 'C. 礼', 'D. 智', 'E. 信'],
    answer: 'ABCDE',
    explanation: '儒家"五常"指仁、义、礼、智、信，是儒家道德伦理的核心内容。'
  },
  {
    id: 4,
    type: '判断题',
    question: 'Krashen的输入假说认为，学习者只要接受足够的语言输入，就能自然习得语言。',
    answer: '错误',
    explanation: 'Krashen的输入假说强调输入必须是可理解的（i+1），并且需要在低焦虑的情感过滤状态下才能有效习得，不是简单的"足够输入"就能自然习得。'
  },
  {
    id: 5,
    type: '填空题',
    question: '六书中，用两个或两个以上的字组合起来表示一个新意义的方法是______。',
    answer: '会意',
    explanation: '会意是用两个或两个以上的字组合起来表示一个新意义的造字法，如"休"（人靠在树旁休息）、"明"（日和月组合表示光明）。'
  }
];

export const StudyResources: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800">📚 2026年3月备考资源中心</h1>
          <p className="text-gray-600 mt-2">国际中文教师证书 · 基于历年真题高频考点整理</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Important Notice */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8 rounded">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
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

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <button className="border-blue-500 text-blue-600 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm">
                高频考点分析
              </button>
              <button className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm">
                模拟练习卷
              </button>
              <button className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm">
                知识点复习提纲
              </button>
            </nav>
          </div>
        </div>

        {/* High Frequency Topics Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-2">📊</span> 高频考点分析
          </h2>
          <p className="text-gray-600 mb-6">基于71道真题（2021-2025）的统计分析，按出现频率和重要性排序</p>

          <div className="space-y-6">
            {highFrequencyTopics.map((topic, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded mr-2">
                        优先级 {topic.priority}
                      </span>
                      <h3 className="text-xl font-semibold text-gray-800">{topic.module}</h3>
                    </div>
                    <p className="text-gray-600 mb-2">{topic.description}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="font-semibold text-gray-700 mr-2">出现频率：</span>
                      <span className="font-bold text-orange-600 mr-4">{topic.count} 题</span>
                      <span className="font-semibold text-gray-700 mr-2">重要性：</span>
                      <span>{topic.importance}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">详细考点：</h4>
                  <ul className="space-y-1">
                    {topic.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600">
                        <span className="mr-2">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Trend Analysis */}
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📈 命题趋势分析</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">难度分布</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• 基础题：约60%（概念理解、知识记忆）</li>
                  <li>• 中等题：约30%（应用分析、案例判断）</li>
                  <li>• 较难题：约10%（综合分析、理论运用）</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">年份趋势</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• 语言学、教学法比重持续增加</li>
                  <li>• 跨文化交际内容逐年丰富</li>
                  <li>• 教学设计类题目更注重实践性</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">命题特点</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• 注重理论与教学实践结合</li>
                  <li>• 案例分析类题目增多</li>
                  <li>• 知识点交叉考查明显</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Sample Questions Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-2">📝</span> 模拟练习卷样题
          </h2>
          <p className="text-gray-600 mb-6">以下展示部分样题，完整模拟卷请参考文档</p>

          <div className="bg-white rounded-lg shadow-md p-6 mb-4">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800">2026年模拟练习卷</h3>
                <p className="text-gray-600">总分：150分 | 时长：120分钟 | 题量：70题</p>
              </div>
              <div className="flex space-x-2">
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                  单选题 50题
                </span>
                <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                  多选题 5题
                </span>
                <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                  判断题 10题
                </span>
                <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                  填空题 5题
                </span>
              </div>
            </div>

            <div className="space-y-8">
              {sampleQuestions.map((q) => (
                <div key={q.id} className="border-l-4 border-blue-500 pl-4">
                  <div className="flex items-center mb-2">
                    <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-2.5 py-0.5 rounded mr-2">
                      {q.type}
                    </span>
                    <span className="text-sm text-gray-500">第 {q.id} 题</span>
                  </div>
                  <p className="text-gray-800 mb-3">{q.question}</p>
                  {q.options && (
                    <div className="space-y-2 mb-3">
                      {q.options.map((opt, idx) => (
                        <div key={idx} className="flex items-center">
                          <input type="radio" name={`q${q.id}`} className="mr-2" />
                          <span className="text-sm text-gray-600">{opt}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="bg-green-50 border border-green-200 rounded p-3">
                    <p className="text-sm text-green-800">
                      <strong>参考答案：</strong>{q.answer}
                    </p>
                    <p className="text-sm text-green-700 mt-1">
                      <strong>解析：</strong>{q.explanation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Study Outline Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-2">📖</span> 知识点复习提纲
          </h2>
          <p className="text-gray-600 mb-6">系统化复习框架，包含100+重点知识点</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: '语言学',
                color: 'blue',
                items: ['语音学：声调、声母、韵母', '词汇学：词的结构、语义场', '句法学：句子成分、句型', '语用学：言语行为、语境']
              },
              {
                title: '词汇语法',
                color: 'green',
                items: ['词语辨析（近义词、反义词）', '虚词：介词、连词、助词', '语法范畴：时、体、态', '句式：把字句、被字句']
              },
              {
                title: '中国文化',
                color: 'purple',
                items: ['哲学思想：儒家、道家、佛家', '文学艺术：诗词、书法、绘画', '传统节日及习俗', '历史人物及朝代']
              },
              {
                title: '汉字学',
                color: 'orange',
                items: ['六书分类及造字法', '笔画顺序与笔顺规则', '偏旁部首系统', '汉字演变历史']
              },
              {
                title: '教学法',
                color: 'red',
                items: ['交际教学法（CLT）', '任务型教学法（TBLT）', '全身反应法（TPR）', '听说法、视听法']
              },
              {
                title: '教育学基础',
                color: 'pink',
                items: ['Krashen输入假说', 'Vygotsky最近发展区', '学习动机理论', '认知学习理论']
              },
              {
                title: '跨文化交际',
                color: 'indigo',
                items: ['文化维度理论', '高/低语境文化', '文化适应理论', '语用失误案例']
              },
              {
                title: '教学设计',
                color: 'teal',
                items: ['教学目标制定', '教学环节设计', '教学活动组织', '教学评估方法']
              },
              {
                title: '测试评估',
                color: 'cyan',
                items: ['语言测试类型', '效度与信度', '成绩测试与水平测试', '评估方法与反馈']
              }
            ].map((module, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className={`inline-block bg-${module.color}-100 text-${module.color}-800 text-xs font-semibold px-2.5 py-0.5 rounded mb-3`}>
                  {module.title}
                </div>
                <ul className="space-y-2">
                  {module.items.map((item, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-600">
                      <span className="mr-2 text-gray-400">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Study Tips */}
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">💡 复习建议</h3>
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
        </section>

        {/* Common Mistakes */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-2">⚠️</span> 易错点警示
          </h2>

          <div className="bg-white rounded-lg shadow-md p-6">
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
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-300">© 2026 国际中文教师证书备考资源中心</p>
          <p className="text-gray-400 text-sm mt-2">
            基于历年真题高频考点整理，仅供学习参考
          </p>
        </div>
      </footer>
    </div>
  );
};

export default StudyResources;
