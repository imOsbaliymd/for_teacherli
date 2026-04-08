// 类型定义

export type LessonStatus = 'locked' | 'trial' | 'unlocked';

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  status: LessonStatus;
  description?: string;
  duration?: string;
  pptFile?: string;
  slideCount?: number;
  chapters?: Chapter[];
}

export interface Chapter {
  id: string;
  title: string;
  duration: string;
  content?: string;
  code?: string;
  hasExercise?: boolean;
}

export interface Demo {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface CodeExercise {
  id: string;
  title: string;
  description: string;
  initialCode: string;
  solution: string;
  hints: string[];
}

export interface PyodideOutput {
  success: boolean;
  output?: string;
  error?: string;
  image?: string;
}
