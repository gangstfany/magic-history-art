export const comparisonFields = Object.freeze({
  form: '形式',
  medium: '材料',
  content: '内容',
  function: '功能',
  context: '历史语境'
});

const lessonTextFields = ['question', 'prompt', 'takeaway', 'thesis', 'aParagraph', 'bParagraph', 'outline'];

export function validateGeneratedLesson(lesson, works) {
  const hasText = value => typeof value === 'string' && value.trim().length > 0;
  const hasEvidence = (work, field) => Object.hasOwn(comparisonFields, field) && hasText(work[field]);
  const validEvidence = row => row && hasText(row.explanation) &&
    hasEvidence(works[0], row.aField) && hasEvidence(works[1], row.bField);

  return Boolean(lesson &&
    lessonTextFields.every(field => hasText(lesson[field])) &&
    typeof lesson.limitations === 'string' &&
    validEvidence(lesson.common) &&
    Array.isArray(lesson.angles) && lesson.angles.length >= 1 && lesson.angles.length <= 3 &&
    lesson.angles.every(row => validEvidence(row) && hasText(row.title)));
}

export function formatGeneratedLesson(lesson, works) {
  if (!validateGeneratedLesson(lesson, works)) throw new Error('Invalid comparison lesson');
  const evidence = row => [
    `${comparisonFields[row.aField]} · ${works[0][row.aField]}`,
    `${comparisonFields[row.bField]} · ${works[1][row.bField]}`
  ];
  return {
    focusInfo: {
      question: lesson.question,
      common: lesson.common.explanation,
      commonSources: evidence(lesson.common),
      takeaway: lesson.takeaway,
      cues: works.map(work => work.recognitionAnchors[0] || '')
    },
    teaching: {
      prompt: lesson.prompt,
      details: lesson.angles.map(row => [row.title, ...evidence(row), row.explanation]),
      answer: [lesson.thesis, lesson.aParagraph, lesson.bParagraph],
      outline: lesson.outline,
      limitations: lesson.limitations
    }
  };
}
