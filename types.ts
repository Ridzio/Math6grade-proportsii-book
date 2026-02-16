
export interface ProportionProblem {
  a: string | number;
  b: string | number;
  c: string | number;
  d: string | number;
  unknownPos: 'a' | 'b' | 'c' | 'd';
  answer: number;
  explanation: string;
}

export enum AppSection {
  LESSON = 'lesson',
  TRAINER = 'trainer',
  PROGRESS = 'progress'
}
