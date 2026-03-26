export type QuestionType = 'single' | 'multiple' | 'judge' | 'fill' | 'short';

export interface Option {
  key: string;   // A / B / C / D
  text: string;
}

export interface Question {
  id: string;
  year: number;        // 考试年份
  part: string;        // 卷别/部分，如 "综合素质" / "中国文化与社会" / "教学知识与技能"
  section: string;     // 细分题型说明
  type: QuestionType;
  stem: string;        // 题干
  options?: Option[];  // 选择题选项
  answer: string | string[];  // 正确答案
  explanation: string;        // 解析
  tags?: string[];            // 知识点标签
  difficulty: 1 | 2 | 3;     // 1易 2中 3难
}

export interface ExamPaper {
  id: string;
  year: number;
  title: string;
  duration: number;   // 分钟
  parts: PaperPart[];
}

export interface PaperPart {
  name: string;
  questions: string[];  // Question id 列表
}

export type ExamMode = 'instant' | 'timed';
export type FilterType = 'all' | 'wrong' | 'correct' | 'unanswered';

export interface UserAnswer {
  questionId: string;
  answer: string | string[];
  isCorrect?: boolean;
  timeSpent?: number;   // 秒
}

export interface ExamSession {
  paperId: string;
  mode: ExamMode;
  startTime: number;
  answers: UserAnswer[];
  submitted: boolean;
  score?: number;
}
