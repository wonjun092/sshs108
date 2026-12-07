import { wednesdayWarsVocabulary } from "./vocabulary";
import february from "./wednesday-data/february";
import march from "./wednesday-data/march";
import april from "./wednesday-data/april";
import may from "./wednesday-data/may";
import june from "./wednesday-data/june";
import cloze from "./wednesday-data/cloze";

export const CHAPTERS = [
  { id: "february", label: "February (2월)" },
  { id: "march", label: "March (3월)" },
  { id: "april", label: "April (4월)" },
  { id: "may", label: "May (5월)" },
  { id: "june", label: "June (6월)" },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];
type QuestionType = "content" | "vocab" | "cloze";
type Options = {
  kind: "content" | "mixed";
  chapters: readonly ChapterId[];
  mode: "choice" | "self";
  count?: number;
};

export type QuizQuestion = {
  id: string;
  chapter: ChapterId;
  type: QuestionType;
  prompt: string;
  passage?: string;
  answer: string;
  choices?: string[];
  alternatives?: readonly string[];
};

type ContentItem = { prompt: string; answer: string; distractors: readonly string[]; passage?: string };
type ClozeItem = { passage: string; answer: string; alternatives?: readonly string[] };
const contentBank: Record<ChapterId, readonly ContentItem[]> = { february, march, april, may, june };
const clozeBank: Record<ChapterId, readonly ClozeItem[]> = cloze;
const vocabulary = new Map(CHAPTERS.map(({ id }) => [
  id, wednesdayWarsVocabulary.filter(({ ch }) => ch.split("-")[0].toLowerCase() === id),
] as const));

export function getQuestionCounts(chapters: readonly ChapterId[]) {
  const counts = { content: 0, vocab: 0, cloze: 0 };
  for (const chapter of new Set(chapters)) {
    counts.content += contentBank[chapter].length;
    counts.vocab += vocabulary.get(chapter)!.length;
    counts.cloze += clozeBank[chapter].length;
  }
  return counts;
}

function shuffled<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function normalize(answer: string) {
  return answer.normalize("NFKC").trim().toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, " ");
}

export function isCorrect(question: QuizQuestion, response: string) {
  const actual = normalize(response);
  return actual !== "" && [question.answer, ...(question.alternatives ?? [])]
    .some((answer) => normalize(answer) === actual);
}

export function buildQuiz({ kind, chapters, mode, count }: Options): QuizQuestion[] {
  const pools: Record<QuestionType, QuizQuestion[]> = { content: [], vocab: [], cloze: [] };
  for (const chapter of new Set(chapters)) {
    contentBank[chapter].forEach(({ prompt, answer, distractors, passage }, index) => {
      pools.content.push({
        id: `${chapter}-content-${index}`, chapter, type: "content", prompt, passage, answer,
        choices: mode === "choice" ? shuffled([answer, ...distractors]) : undefined,
      });
    });
    if (kind === "content") continue;

    const words = vocabulary.get(chapter)!;
    words.forEach((word, index) => {
      const excluded = new Set([word.word, word.correctFill, ...(word.acceptedAnswers ?? [])].map(normalize));
      const distractors = [...new Set(words
        .filter((other) => other.koreanMeaning !== word.koreanMeaning && !excluded.has(normalize(other.word)))
        .map((other) => other.correctFill)
        .filter((fill) => !excluded.has(normalize(fill))))];
      pools.vocab.push({
        id: `${chapter}-vocab-${index}`, chapter, type: "vocab",
        prompt: `예문의 빈칸에 알맞은 표현을 고르세요. (${word.koreanMeaning})`,
        passage: word.sent, answer: word.correctFill,
        choices: shuffled([word.correctFill, ...shuffled(distractors).slice(0, 3)]),
      });
    });
    clozeBank[chapter].forEach(({ passage, answer, alternatives }, index) => {
      pools.cloze.push({
        id: `${chapter}-cloze-${index}`, chapter, type: "cloze", passage, answer, alternatives,
        prompt: "지문을 읽고 빈칸에 알맞은 Part 2 단어나 표현을 쓰세요.",
      });
    });
  }

  const total = pools.content.length + pools.vocab.length + pools.cloze.length;
  const limit = Math.min(count ?? total, total);
  if (!Number.isSafeInteger(limit) || limit < 1) return [];
  if (kind === "content") return shuffled(pools.content).slice(0, limit);

  // Take one from each type per round; when a bank runs out, the others fill its places.
  const decks = shuffled(Object.values(pools).map(shuffled));
  const questions: QuizQuestion[] = [];
  while (questions.length < limit) {
    for (const deck of decks) {
      const question = deck.pop();
      if (question) questions.push(question);
      if (questions.length === limit) break;
    }
  }
  return shuffled(questions);
}
