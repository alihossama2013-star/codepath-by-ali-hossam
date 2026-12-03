import { TrackExamQuestion } from './types';
import {
  cssTrackExamQuestions,
  htmlTrackExamQuestions,
  jsTrackExamQuestions,
} from './trackExamsPart1';
import {
  backendTrackExamQuestions,
  reactTrackExamQuestions,
} from './trackExamsPart2';

export const TRACK_EXAM_PASS_PERCENT = 70;

export const trackExamsByLanguage: Record<string, TrackExamQuestion[]> = {
  html: htmlTrackExamQuestions,
  css: cssTrackExamQuestions,
  javascript: jsTrackExamQuestions,
  react: reactTrackExamQuestions,
  backend: backendTrackExamQuestions,
};

export const trackExams: TrackExamQuestion[] = [
  ...htmlTrackExamQuestions,
  ...cssTrackExamQuestions,
  ...jsTrackExamQuestions,
  ...reactTrackExamQuestions,
  ...backendTrackExamQuestions,
];

export function getTrackExamQuestions(languageId: string): TrackExamQuestion[] {
  return trackExamsByLanguage[languageId] ?? [];
}
