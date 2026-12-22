// Stage 33B-1 (in progress): open-ended "yazılı" questions for grades 9–11, one per Maarif learning outcome.
// The theme (topic) of each question is found from its outcome code; the screen code follows when the stage is finished.
import type { RubricItem } from './exam-prep-grade8';

export type MaarifSeed = {
  /** Learning outcome code, e.g. "MAT.9.1.3" (TDE: the skill code, e.g. "TDE2.2"). */
  outcome: string;
  /** Theme, only where it cannot be found from the outcome code (Türk Dili ve Edebiyatı, English). */
  topic?: string;
  context: string;
  prompt: string;
  answer: string;
  rubric: readonly RubricItem[];
};
