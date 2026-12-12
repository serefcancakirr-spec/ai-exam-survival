// Stage 30: a Quiz Center question's text. Grade 12 YKS questions carry the exam's reading text in front of the question:
// it is shown as normal text (like in the practice exams) and only the question itself in bold.
import { splitYksPrompt } from './quiz-bank-yks12';

export function QuizPrompt({ question, className, passageClassName }: { question: { id: string; prompt: string }; className: string; passageClassName: string }) {
  const { passage, prompt } = splitYksPrompt(question);
  return (
    <>
      {passage && (
        <p className={`whitespace-pre-line text-[#1a3e3f] ${passageClassName}`} data-content="quiz" data-testid="quiz-yks-passage">
          {passage}
        </p>
      )}
      <p className={className} data-content="quiz">
        {prompt}
      </p>
    </>
  );
}
