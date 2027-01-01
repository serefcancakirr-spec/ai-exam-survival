// Stage 22: every exam-mode question (TYT from Stage 22A, AYT Sayısal from Stage 22B-1, AYT Sözel from Stage 22B-2a, YDT from Stage 22C, LGS from Stage 27B; the Stage 42 TYT topic questions since Stage 43, sets 2 and 3 of the TYT; the Stage 44 AYT topic questions since Stage 45, sets 2 and 3 of the AYT; retired YDT questions stay here so saved exams can be reviewed), found by id.
import { AYT_QUESTIONS } from './ayt-bank';
import { LGS_QUESTIONS } from './lgs-bank';
import { AYT_SOZEL_QUESTIONS } from './ayt-sozel-bank';
import { TYT_QUESTIONS, type TytQuestion } from './tyt-bank';
import { YDT_ALL_QUESTIONS } from './ydt-bank';
import { TYT_EXTRA_QUESTIONS } from './tyt-sets';
import { AYT_EXTRA_QUESTIONS } from './ayt-sets';

export const EXAM_QUESTIONS: TytQuestion[] = [...TYT_QUESTIONS, ...TYT_EXTRA_QUESTIONS, ...AYT_QUESTIONS, ...AYT_SOZEL_QUESTIONS, ...AYT_EXTRA_QUESTIONS, ...YDT_ALL_QUESTIONS, ...LGS_QUESTIONS];
export const EXAM_BY_ID = new Map(EXAM_QUESTIONS.map((question) => [question.id, question]));
