import { ExamType } from '../types';

/**
 * Official IELTS Overall Band Calculator
 * Rule: Take the arithmetic mean of all 4 skills.
 * If average ends in .25 -> rounds up to .5
 * If average ends in .75 -> rounds up to next whole band
 * If average ends in .125 -> rounds to .0
 * If average ends in .375 -> rounds to .5
 * If average ends in .625 -> rounds to .5
 * If average ends in .875 -> rounds to next whole
 * Mathematically: Math.round(average * 2) / 2
 */
export function calculateOverallBand(
  listening: number | null,
  reading: number | null,
  writing: number | null,
  speaking: number | null
): number | null {
  const scores = [listening, reading, writing, speaking].filter(
    (s): s is number => typeof s === 'number' && !isNaN(s) && s > 0
  );

  if (scores.length < 4) {
    return null; // Official overall band requires all 4 components
  }

  const sum = scores.reduce((acc, curr) => acc + curr, 0);
  const average = sum / 4;
  return Math.round(average * 2) / 2;
}

/**
 * Listening Raw Score (out of 40) to Band conversion (both Academic and General Training)
 */
export function rawScoreToListeningBand(rawScore: number): number {
  if (rawScore >= 39) return 9.0;
  if (rawScore >= 37) return 8.5;
  if (rawScore >= 35) return 8.0;
  if (rawScore >= 32) return 7.5;
  if (rawScore >= 30) return 7.0;
  if (rawScore >= 26) return 6.5;
  if (rawScore >= 23) return 6.0;
  if (rawScore >= 18) return 5.5;
  if (rawScore >= 16) return 5.0;
  if (rawScore >= 13) return 4.5;
  if (rawScore >= 10) return 4.0;
  if (rawScore >= 8) return 3.5;
  if (rawScore >= 6) return 3.0;
  if (rawScore >= 4) return 2.5;
  return 2.0;
}

/**
 * Reading Raw Score (out of 40) to Band conversion
 * Note: Academic and General Training have distinct conversion scales.
 */
export function rawScoreToReadingBand(rawScore: number, examType: ExamType): number {
  if (examType === 'academic') {
    if (rawScore >= 39) return 9.0;
    if (rawScore >= 37) return 8.5;
    if (rawScore >= 35) return 8.0;
    if (rawScore >= 33) return 7.5;
    if (rawScore >= 30) return 7.0;
    if (rawScore >= 27) return 6.5;
    if (rawScore >= 23) return 6.0;
    if (rawScore >= 19) return 5.5;
    if (rawScore >= 15) return 5.0;
    if (rawScore >= 13) return 4.5;
    if (rawScore >= 10) return 4.0;
    if (rawScore >= 8) return 3.5;
    if (rawScore >= 6) return 3.0;
    return 2.5;
  } else {
    // General Training Reading conversion
    if (rawScore === 40) return 9.0;
    if (rawScore >= 39) return 8.5;
    if (rawScore >= 37) return 8.0;
    if (rawScore >= 36) return 7.5;
    if (rawScore >= 34) return 7.0;
    if (rawScore >= 32) return 6.5;
    if (rawScore >= 30) return 6.0;
    if (rawScore >= 27) return 5.5;
    if (rawScore >= 23) return 5.0;
    if (rawScore >= 19) return 4.5;
    if (rawScore >= 15) return 4.0;
    if (rawScore >= 12) return 3.5;
    if (rawScore >= 9) return 3.0;
    return 2.5;
  }
}

/**
 * Writing Band calculation: Task 2 carries twice the weight of Task 1.
 * Formal formula: (Task 1 + (Task 2 * 2)) / 3 rounded according to IELTS half-band conventions
 */
export function calculateWritingBand(task1Band: number, task2Band: number): number {
  const weighted = (task1Band + task2Band * 2) / 3;
  return Math.round(weighted * 2) / 2;
}
