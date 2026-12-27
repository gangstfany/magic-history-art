import test from 'node:test';
import assert from 'node:assert/strict';
import { createComparisonGenerator } from '../scripts/comparison-generation.mjs';
import { formatGeneratedLesson } from '../art-comparison-data.mjs';

const first = {id:'one', apNumber:1, titleEn:'First', form:'First form', context:'First context', recognitionAnchors:['First cue']};
const second = {id:'two', apNumber:2, titleEn:'Second', form:'Second form', context:'Second context', recognitionAnchors:['Second cue']};
const lesson = {
  question:'问题', prompt:'Compare', common:{aField:'form', bField:'context', explanation:'共同点'},
  angles:[{title:'形式', aField:'form', bField:'context', explanation:'解释'}],
  takeaway:'重点', thesis:'Thesis', aParagraph:'First essay', bParagraph:'Second essay',
  outline:'结构', limitations:''
};

test('generation reuses one canonical request across orientations and resolves evidence from the catalog', async () => {
  let requests = 0;
  const generate = createComparisonGenerator([first, second], async works => {
    requests++;
    assert.deepEqual(works.map(work => work.id), ['one', 'two']);
    return lesson;
  });
  const [reversed, direct] = await Promise.all([generate('two', 'one'), generate('one', 'two')]);
  assert.equal(requests, 1);
  assert.equal(direct.aParagraph, 'First essay');
  const rendered = formatGeneratedLesson(reversed, [second, first]);
  assert.deepEqual(rendered.teaching.details[0], ['形式', '历史语境 · Second context', '形式 · First form', '解释']);
  assert.deepEqual(rendered.teaching.answer, ['Thesis', 'Second essay', 'First essay']);
  assert.equal(await generate('one', 'one'), null);
  assert.equal(await generate('one', 'anything'), null);
});

test('unsupported source fields are rejected and a failed generation can be retried', async () => {
  let attempts = 0;
  const generate = createComparisonGenerator([first, second], async () => {
    attempts++;
    return attempts === 1 ? {...lesson, common:{...lesson.common, aField:'date'}} : lesson;
  });
  await assert.rejects(generate('one', 'two'), /Invalid comparison lesson/);
  assert.equal((await generate('one', 'two')).thesis, 'Thesis');
});

test('the OpenAI adapter sends only catalog evidence and reads structured output', async () => {
  const { createOpenAIComparison } = await import('../scripts/comparison-generation.mjs');
  const run = createOpenAIComparison({
    apiKey: 'dummy-test-key',
    fetchResponse: async (url, options) => {
      assert.equal(url, 'https://api.openai.com/v1/responses');
      const body = JSON.parse(options.body);
      assert.equal(body.store, false);
      assert.equal(body.text.format.type, 'json_schema');
      assert.deepEqual(JSON.parse(body.input), [
        {apNumber:1, titleEn:'First', form:'First form', context:'First context', recognitionAnchors:['First cue']},
        {apNumber:2, titleEn:'Second', form:'Second form', context:'Second context', recognitionAnchors:['Second cue']}
      ]);
      return new Response(JSON.stringify({
        status:'completed', output:[{type:'message', content:[{type:'output_text', text:JSON.stringify(lesson)}]}]
      }));
    }
  });
  assert.deepEqual(await run([{...first, imageUrl:'excluded'}, second]), lesson);
});
