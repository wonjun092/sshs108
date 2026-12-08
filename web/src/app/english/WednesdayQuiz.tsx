"use client";

import { memo, useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  CHAPTERS,
  buildQuiz,
  getQuestionCounts,
  isCorrect,
  type ChapterId,
  type QuizQuestion,
} from "./wednesday-quiz-rules";
import styles from "./wednesday-quiz.module.css";

type QuizKind = "content" | "mixed";
type Mode = "choice" | "self";
type Answers = Record<string, string>;

const titles = { content: "내용퀴즈", mixed: "종합퀴즈" };
const typeNames = { content: "내용 이해", vocab: "단어", cloze: "지문 빈칸" };
const chapterIds = CHAPTERS.map(({ id }) => id);
const chapterLabels = new Map(CHAPTERS.map(({ id, label }) => [id, label]));

function Setup({ kind, onStart }: { kind: QuizKind; onStart: (questions: QuizQuestion[]) => void }) {
  const [chapters, setChapters] = useState<ChapterId[]>(chapterIds);
  const [mode, setMode] = useState<Mode>("choice");
  const [requested, setRequested] = useState<string | null>(null);
  const counts = getQuestionCounts(chapters);
  const mixed = kind === "mixed";
  const max = mixed ? counts.content + counts.vocab + counts.cloze : counts.content;
  const min = mixed ? 3 : 1;
  const count = requested ?? String(mixed ? Math.min(15, max) : max);

  function select(next: ChapterId[]) {
    setChapters(next);
    setRequested(null);
  }

  function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const questions = buildQuiz({ kind, chapters, mode, count: Number(count) });
    if (questions.length) onStart(questions);
  }

  return (
    <form onSubmit={start}>
      <h2>{titles[kind]}</h2>
      <p className={styles.intro}>{mixed
        ? "Part 2 단어, 수업 자료의 내용 문제, 수업 내용을 바탕으로 새로 쓴 긴 지문의 빈칸 문제를 섞어 풉니다."
        : "단원을 선택한 뒤 한 문제씩 풀고, 답을 제출할 때마다 채점 결과를 확인하세요."}</p>
      <fieldset className={styles.group}>
        <legend>시험 범위</legend>
        <label className={styles.selectAll}>
          <input type="checkbox" checked={chapters.length === chapterIds.length}
            ref={(input) => { if (input) input.indeterminate = chapters.length > 0 && chapters.length < chapterIds.length; }}
            onChange={(event) => select(event.target.checked ? chapterIds : [])} />
          Part 2 전체 선택
        </label>
        <div className={styles.chapters}>
          {CHAPTERS.map(({ id, label }) => (
            <label key={id} className={styles.chapter}>
              <input type="checkbox" checked={chapters.includes(id)}
                onChange={(event) => select(event.target.checked ? [...chapters, id] : chapters.filter((chapter) => chapter !== id))} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className={styles.group}>
        <legend>내용 문제 응시 방식</legend>
        <div className={styles.modes}>
          <label className={styles.mode}>
            <input type="radio" name="content-mode" checked={mode === "choice"} onChange={() => setMode("choice")} />
            <span><strong>객관식</strong><small>보기를 고르면 제출 후 자동 채점합니다.</small></span>
          </label>
          <label className={styles.mode}>
            <input type="radio" name="content-mode" checked={mode === "self"} onChange={() => setMode("self")} />
            <span><strong>주관식 · 자기채점</strong><small>직접 쓴 답을 제출한 뒤 모범 답안과 비교합니다.</small></span>
          </label>
        </div>
      </fieldset>
      <div className={styles.countRow}>
        <label htmlFor="wednesday-count">출제 문항 수</label>
        <input id="wednesday-count" type="number" min={min} max={max} step={1} value={count}
          required disabled={!max} aria-describedby="wednesday-range" onChange={(event) => setRequested(event.target.value)} />
        <span id="wednesday-range">{max ? `선택 범위 ${min}~${max}문항` : "단원을 선택하세요."}</span>
      </div>
      <button className={styles.primary} type="submit" disabled={max < min}>{titles[kind]} 시작</button>
    </form>
  );
}

function QuestionTitle({ question, index }: { question: QuizQuestion; index: number }) {
  return (
    <>
      <div className={styles.meta}>{index + 1}번 · {chapterLabels.get(question.chapter)} · {typeNames[question.type]}</div>
      <h3 id={`q-${question.id}`}>{question.prompt}</h3>
      {question.passage && <p className={styles.passage} lang="en">{question.passage}</p>}
    </>
  );
}

function AnswerReview({ question, answer, correct, onMark, modelAnswer = Boolean(onMark) }: {
  question: QuizQuestion; answer: string; correct?: boolean; onMark?: (correct: boolean) => void; modelAnswer?: boolean;
}) {
  return (
    <>
      <dl className={styles.answerKey}>
        <div><dt>내 답</dt><dd>{answer || "미응답"}</dd></div>
        <div><dt>{modelAnswer ? "모범 답안" : "정답"}</dt><dd>{question.answer}</dd></div>
      </dl>
      {onMark ? (
        <fieldset className={styles.markGroup}>
          <legend>내 답 채점</legend>
          {[true, false].map((value) => (
            <label key={String(value)} className={styles.chapter}>
              <input type="radio" name={`mark-${question.id}`} checked={correct === value} onChange={() => onMark(value)} />
              {value ? "정답" : "오답"}
            </label>
          ))}
        </fieldset>
      ) : <p className={correct ? styles.correct : styles.incorrect}>{correct ? "정답" : "오답"}</p>}
    </>
  );
}

function AnswerKey({ questions, answers }: { questions: QuizQuestion[]; answers: Answers }) {
  const [marks, setMarks] = useState<Partial<Record<string, boolean>>>({});
  const results = questions.map((question) => {
    const answer = answers[question.id]?.trim() ?? "";
    const selfMark = question.type === "content" && !question.choices && answer.length > 0;
    return { question, answer, selfMark, correct: selfMark ? marks[question.id] : answer.length > 0 && isCorrect(question, answer) };
  });
  const pending = results.filter(({ correct }) => correct === undefined).length;
  const score = results.filter(({ correct }) => correct === true).length;

  return (
    <>
      <div className={styles.summary} role="status">
        {pending ? <>자기채점할 문항 <strong>{pending}개</strong></> : <>최종 점수 <strong>{score} / {questions.length}</strong></>}
      </div>
      <ol className={styles.questions} aria-label="문항별 답지">
        {results.map(({ question, answer, selfMark, correct }, index) => (
          <li key={question.id} className={styles.question}>
            <QuestionTitle question={question} index={index} />
            <AnswerReview question={question} answer={answer} correct={correct}
              onMark={selfMark ? (value) => setMarks((previous) => ({ ...previous, [question.id]: value })) : undefined} />
          </li>
        ))}
      </ol>
      {results.some(({ selfMark }) => selfMark) && (
        <p className={styles.bottomScore}>{pending ? `자기채점 ${pending}문항 남음` : `최종 점수 ${score} / ${questions.length}`}</p>
      )}
    </>
  );
}

const AnswerField = memo(function AnswerField({ question, index, value, onAnswer }: {
  question: QuizQuestion; index: number; value: string; onAnswer: (id: string, value: string) => void;
}) {
  const labelId = `q-${question.id}`;
  return (
    <li className={styles.question}>
      <QuestionTitle question={question} index={index} />
      {question.choices ? (
        <div role="radiogroup" aria-labelledby={labelId} className={styles.choices}>
          {question.choices.map((choice) => (
            <label key={choice} className={styles.choice}>
              <input type="radio" name={question.id} value={choice} checked={value === choice}
                onChange={() => onAnswer(question.id, choice)} />
              {choice}
            </label>
          ))}
        </div>
      ) : question.type === "content" ? (
        <textarea rows={3} aria-labelledby={labelId} placeholder="내 답을 작성하세요."
          value={value} onChange={(event) => onAnswer(question.id, event.target.value)} />
      ) : (
        <>
          <p id={`hint-${question.id}`} className={styles.clozeHint}>첫 글자 <strong>{question.answer.trim().charAt(0).toUpperCase()}</strong> · 빈칸에 들어갈 단어 전체를 쓰세요.</p>
          <input type="text" aria-labelledby={labelId} aria-describedby={`hint-${question.id}`}
            placeholder="단어 입력" autoComplete="off" autoCapitalize="none" spellCheck={false}
            value={value} onChange={(event) => onAnswer(question.id, event.target.value)} />
        </>
      )}
    </li>
  );
});

type AttemptProps = { questions: QuizQuestion[]; onReset: () => void };

function ContentAttempt({ questions, onReset }: AttemptProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [marks, setMarks] = useState<Partial<Record<string, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const review = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (submitted ? review.current : heading.current)?.focus();
  }, [index, submitted]);

  if (index === questions.length) {
    const score = Object.values(marks).filter((result) => result === true).length;
    return (
      <>
        <h2 ref={heading} tabIndex={-1}>내용퀴즈 결과</h2>
        <div className={styles.summary} role="status">최종 점수 <strong>{score} / {questions.length}</strong></div>
        <details className={styles.reviewList}>
          <summary>문항별 답지 보기</summary>
          <ol className={styles.questions} aria-label="문항별 답지">
            {questions.map((question, i) => (
              <li className={styles.question} key={question.id}>
                <QuestionTitle question={question} index={i} />
                <AnswerReview question={question} answer={answers[question.id]?.trim() ?? ""} correct={marks[question.id]} modelAnswer={!question.choices} />
              </li>
            ))}
          </ol>
        </details>
        <button type="button" className={styles.primary} onClick={onReset}>시험 범위 다시 선택</button>
      </>
    );
  }

  const question = questions[index];
  const answer = answers[question.id] ?? "";
  const correct = marks[question.id];
  function mark(value: boolean) {
    setMarks((previous) => ({ ...previous, [question.id]: value }));
  }
  function submit() {
    if (submitted) return;
    if (!answer.trim() || question.choices) mark(isCorrect(question, answer));
    setSubmitted(true);
  }
  function next() {
    if (correct === undefined) return;
    setSubmitted(false);
    setIndex(index + 1);
  }

  return (
    <>
      <h2 className={styles.questionHeading} ref={heading} tabIndex={-1}>
        내용퀴즈 <span>문제 {index + 1} / {questions.length}</span>
      </h2>
      {submitted ? (
        <>
          <div className={styles.question} ref={review} tabIndex={-1} role="region" aria-label="제출한 답 채점">
            <QuestionTitle question={question} index={index} />
            <AnswerReview question={question} answer={answer.trim()} correct={correct} modelAnswer={!question.choices}
              onMark={!question.choices && answer.trim() ? mark : undefined} />
          </div>
          <button type="button" className={styles.primary} disabled={correct === undefined} onClick={next}>
            {index === questions.length - 1 ? "결과 보기" : "다음 문제"}
          </button>
        </>
      ) : (
        <>
          <ol className={styles.questions} start={index + 1} aria-label="시험 문제">
            <AnswerField question={question} index={index} value={answer}
              onAnswer={(id, value) => setAnswers((previous) => ({ ...previous, [id]: value }))} />
          </ol>
          <div className={styles.answerActions}>
            <button type="button" className={styles.primary} disabled={!answer.trim()} onClick={submit}>답안 제출</button>
            {!answer.trim() && <button type="button" className={styles.skip} onClick={submit}>모르겠어요</button>}
          </div>
        </>
      )}
    </>
  );
}

function MixedAttempt({ questions, onReset }: AttemptProps) {
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus();
  }, [submitted]);

  const answered = Object.values(answers).filter((value) => value.trim()).length;
  const answer = useCallback((id: string, value: string) => {
    setAnswers((previous) => ({ ...previous, [id]: value }));
  }, []);

  return (
    <>
      <h2 ref={heading} tabIndex={-1}>{titles.mixed}{submitted && " 답지"}</h2>
      {submitted ? (
        <>
          <AnswerKey questions={questions} answers={answers} />
          <button type="button" className={styles.primary} onClick={onReset}>시험 범위 다시 선택</button>
        </>
      ) : (
        <>
          <p className={styles.intro}>총 {questions.length}문항 · 답을 제출하면 답지를 확인할 수 있습니다.</p>
          <ol className={styles.questions} aria-label="시험 문제">
            {questions.map((question, index) => (
              <AnswerField key={question.id} question={question} index={index} value={answers[question.id] ?? ""} onAnswer={answer} />
            ))}
          </ol>
          <p className={styles.submitNote}>응답 {answered} / {questions.length}문항{answered < questions.length && " · 미응답 문항은 오답 처리됩니다."}</p>
          <button type="button" className={styles.primary} onClick={() => setSubmitted(true)}>답안 제출</button>
        </>
      )}
    </>
  );
}

function Session({ kind }: { kind: QuizKind }) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const Attempt = kind === "content" ? ContentAttempt : MixedAttempt;
  return (
    <section className={styles.card}>
      <div hidden={questions.length > 0}><Setup kind={kind} onStart={setQuestions} /></div>
      {questions.length > 0 && <Attempt questions={questions} onReset={() => setQuestions([])} />}
    </section>
  );
}

export default function WednesdayQuiz({ kind }: { kind: QuizKind }) {
  return <Session key={kind} kind={kind} />;
}
