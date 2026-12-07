import test from 'node:test';
import assert from 'node:assert/strict';
import { require as loadTs } from 'tsx/cjs/api';

const { CHAPTERS, getQuestionCounts, buildQuiz, isCorrect } =
  loadTs('../src/app/english/wednesday-quiz-rules.ts', import.meta.url);
const { wednesdayWarsVocabulary } = loadTs('../src/app/english/vocabulary.ts', import.meta.url);
const chapters = CHAPTERS.map(({ id }) => id);

test('the full content exam includes every question in the selected chapters exactly once in either mode', () => {
  for (const chapter of chapters) {
    const opts = { kind: 'content', chapters: [chapter, chapter] };
    const auto = buildQuiz({ ...opts, mode: 'choice' });
    const written = buildQuiz({ ...opts, mode: 'self' });
    assert.equal(auto.length, getQuestionCounts([chapter]).content);
    assert.ok(auto.length > 0);
    assert.equal(new Set(auto.map(q => q.id)).size, auto.length);
    assert.deepEqual(new Set(written.map(q => q.id)), new Set(auto.map(q => q.id)));
    assert.ok(written.every(q => q.choices === undefined));
    for (const question of auto) {
      assert.equal(question.type, 'content');
      assert.equal(question.chapter, chapter);
      assert.equal(question.choices.length, 4);
      assert.equal(new Set(question.choices).size, 4);
      assert.deepEqual(question.choices.filter(choice => isCorrect(question, choice)), [question.answer]);
    }
  }
  assert.deepEqual(buildQuiz({ kind: 'content', chapters: [], mode: 'choice' }), []);
});

test('mixed exams draw from every type, stay within the chosen chapter and exhaust small banks without repeats', () => {
  const opts = { kind: 'mixed', chapters: ['march'], mode: 'self' };
  const counts = getQuestionCounts(opts.chapters);
  for (const requested of [3, 9, counts.cloze * 3 + 5, 1_000]) {
    const quiz = buildQuiz({ ...opts, count: requested });
    const total = counts.content + counts.vocab + counts.cloze;
    assert.equal(quiz.length, Math.min(requested, total));
    assert.equal(new Set(quiz.map(q => q.id)).size, quiz.length);
    assert.ok(quiz.every(q => q.chapter === 'march'));
    const types = ['content', 'vocab', 'cloze'].map(type => quiz.filter(q => q.type === type).length);
    assert.ok(types.every(count => count > 0));
    if (requested <= counts.cloze * 3) assert.equal(Math.max(...types) - Math.min(...types), 0);
    assert.ok(quiz.every(q => (q.type === 'vocab') === Boolean(q.choices)));
  }
});

test('the mixed vocabulary bank uses all 193 existing Part 2 examples and the correct inflected forms', () => {
  const all = buildQuiz({ kind: 'mixed', chapters, mode: 'choice' });
  const vocabulary = all.filter(q => q.type === 'vocab');
  assert.equal(vocabulary.length, 193);
  const originals = wednesdayWarsVocabulary.filter(word => chapters.includes(word.ch.split('-')[0].toLowerCase()));
  assert.deepEqual(vocabulary.map(q => q.passage).sort(), originals.map(q => q.sent).sort());
  for (const question of vocabulary) {
    const original = originals.find(word => word.sent === question.passage && word.correctFill === question.answer);
    assert.ok(original);
    assert.ok(question.prompt.includes(original.koreanMeaning));
    assert.equal(question.chapter, original.ch.split('-')[0].toLowerCase());
    assert.equal(question.choices.length, 4);
    assert.equal(new Set(question.choices.map(choice => choice.toLowerCase())).size, 4);
    assert.deepEqual(question.choices.filter(choice => isCorrect(question, choice)), [question.answer]);
  }
});

test('long passages have a single blank and accept their listed alternatives, capitalization and spacing', () => {
  const quiz = buildQuiz({ kind: 'mixed', chapters, mode: 'self' });
  for (const question of quiz.filter(q => q.type === 'cloze')) {
    assert.equal(question.passage.match(/_+/g)?.length, 1);
    for (const answer of [question.answer, ...(question.alternatives ?? [])]) {
      assert.equal(isCorrect(question, '  ' + answer.toUpperCase() + ' '), true);
    }
    assert.equal(isCorrect(question, ' '), false);
    assert.equal(isCorrect(question, 'incorrect test answer'), false);
  }
  assert.ok(isCorrect({ answer: "didn't give in" }, ' didn’t    GIVE in  '));
});
