import React from 'react';
import type { Question } from '../types/index';
import { BookOpen, Lightbulb, CheckCircle2, XCircle } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  userAnswer?: string | string[];
  showAnswer?: boolean;
  isCorrect?: boolean;
  onChange?: (answer: string | string[]) => void;
  disabled?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  userAnswer = '',
  showAnswer = false,
  isCorrect,
  onChange,
  disabled = false,
}) => {
  const handleOptionClick = (optionKey: string) => {
    if (disabled || !onChange) return;

    if (question.type === 'multiple') {
      const currentAnswers = Array.isArray(userAnswer) ? userAnswer : [userAnswer].filter(Boolean);
      if (currentAnswers.includes(optionKey)) {
        onChange(currentAnswers.filter(k => k !== optionKey));
      } else {
        onChange([...currentAnswers, optionKey]);
      }
    } else {
      onChange(optionKey);
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (disabled || !onChange) return;
    onChange(e.target.value);
  };

  const getOptionStatus = (optionKey: string) => {
    if (!showAnswer) return 'default';
    const correctAnswer = Array.isArray(question.answer) ? question.answer : [question.answer];
    const isCorrectOption = correctAnswer.includes(optionKey);
    const isUserOption = Array.isArray(userAnswer) ? userAnswer.includes(optionKey) : userAnswer === optionKey;

    if (isCorrectOption) return 'correct';
    if (isUserOption && !isCorrectOption) return 'wrong';
    return 'default';
  };

  const renderOptions = () => {
    if (!question.options) return null;

    return (
      <div className="space-y-3 mt-4">
        {question.options.map((option) => {
          const status = getOptionStatus(option.key);
          const isUserOption = Array.isArray(userAnswer)
            ? userAnswer.includes(option.key)
            : userAnswer === option.key;

          const baseClass = "w-full text-left p-4 rounded-lg border-2 transition-all cursor-pointer flex items-start gap-3";
          const statusClasses = {
            correct: "bg-green-50 border-green-500",
            wrong: "bg-red-50 border-red-500",
            default: isUserOption ? "bg-blue-50 border-blue-500" : "bg-white border-gray-200 hover:border-blue-300"
          };

          return (
            <button
              key={option.key}
              onClick={() => handleOptionClick(option.key)}
              disabled={disabled}
              className={`${baseClass} ${statusClasses[status]}`}
            >
              <span className="font-bold text-gray-700">{option.key}.</span>
              <span className="text-gray-800">{option.text}</span>
            </button>
          );
        })}
      </div>
    );
  };

  const renderInput = () => {
    if (question.type === 'short') {
      return (
        <textarea
          value={userAnswer as string}
          onChange={handleTextChange}
          disabled={disabled}
          placeholder="请输入您的答案..."
          className="w-full mt-4 p-4 border-2 border-gray-200 rounded-lg min-h-[120px] focus:border-blue-500 focus:outline-none disabled:bg-gray-50"
        />
      );
    }

    if (question.type === 'fill') {
      const blanks = question.stem.split('______');
      return (
        <div className="mt-4">
          <div className="text-gray-800 leading-relaxed">
            {blanks.map((part, index) => (
              <React.Fragment key={index}>
                {part}
                {index < blanks.length - 1 && (
                  <input
                    type="text"
                    value={Array.isArray(userAnswer) ? (userAnswer[index] || '') : ''}
                    onChange={(e) => {
                      const values = Array.isArray(userAnswer) ? [...userAnswer] : [];
                      values[index] = e.target.value;
                      onChange(values);
                    }}
                    disabled={disabled}
                    className="inline-block w-32 mx-1 px-2 py-1 border-b-2 border-gray-400 bg-transparent focus:border-blue-500 focus:outline-none disabled:bg-gray-50"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      );
    }

    return renderOptions();
  };

  const getQuestionTypeLabel = () => {
    const labels = {
      single: '单选题',
      multiple: '多选题',
      judge: '判断题',
      fill: '填空题',
      short: '简答题',
    };
    return labels[question.type];
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      {/* 题型标签 */}
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
          {getQuestionTypeLabel()}
        </span>
        {question.difficulty && (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
            难度：{question.difficulty === 1 ? '易' : question.difficulty === 2 ? '中' : '难'}
          </span>
        )}
      </div>

      {/* 题目信息 */}
      <div className="flex items-start gap-2 text-sm text-gray-500 mb-3">
        <BookOpen className="w-4 h-4 mt-0.5 flex-shrink-0" />
        <span>{question.part} - {question.section}</span>
      </div>

      {/* 题干 */}
      <div className="text-lg font-medium text-gray-900 leading-relaxed mb-6">
        {question.stem}
      </div>

      {/* 答案区域 */}
      {question.type !== 'fill' ? renderOptions() : renderInput()}

      {/* 判断题 */}
      {question.type === 'judge' && (
        <div className="flex gap-4 mt-4">
          {['正确', '错误'].map((option) => {
            const isSelected = userAnswer === option;
            const isCorrectAnswer = question.answer === option;
            let statusClass = 'bg-white border-gray-200 hover:border-blue-300';

            if (showAnswer) {
              if (isCorrectAnswer) statusClass = 'bg-green-50 border-green-500';
              else if (isSelected && !isCorrectAnswer) statusClass = 'bg-red-50 border-red-500';
            } else if (isSelected) {
              statusClass = 'bg-blue-50 border-blue-500';
            }

            return (
              <button
                key={option}
                onClick={() => onChange && onChange(option)}
                disabled={disabled}
                className={`flex-1 p-4 rounded-lg border-2 transition-all ${statusClass}`}
              >
                <span className="font-medium text-gray-700">{option}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* 答案反馈 */}
      {showAnswer && (
        <div className="mt-6 p-4 rounded-lg border-2 bg-gray-50">
          <div className="flex items-start gap-2 mb-3">
            <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <span className="font-medium text-gray-900">答案解析</span>
          </div>

          <div className="space-y-3">
            {question.type !== 'short' && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">正确答案：</span>
                <span className={`font-bold ${isCorrect ? 'text-green-600' : 'text-blue-600'}`}>
                  {Array.isArray(question.answer) ? question.answer.join('、') : question.answer}
                </span>
                {isCorrect !== undefined && (
                  isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500" />
                  )
                )}
              </div>
            )}
            <p className="text-gray-700 leading-relaxed">{question.explanation}</p>
            {question.tags && question.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {question.tags.map(tag => (
                  <span key={tag} className="text-xs px-2 py-1 bg-gray-200 text-gray-600 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
