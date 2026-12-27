import test from 'node:test';
import assert from 'node:assert/strict';
import {parseLrc,parseSubtitles} from '../src/model.js';

test('LRC: 次の行の開始で終わり、空行は字幕にしない', () => {
  const cues=parseLrc('[ti:Song]\n[00:01.50]夜を駆ける\n[00:04.00]きみの声が\n[00:07.25]\n[00:30.00]ラスト');
  assert.deepEqual(cues.map(c=>c.text),['夜を駆ける','きみの声が','ラスト']);
  assert.equal(cues[0].start,1.5); assert.equal(cues[0].end,4);
  assert.equal(cues[1].end,7.25);
  assert.equal(cues[2].end,34);
});
test('LRC: 1行に複数の時刻があっても全部使う', () => {
  const cues=parseLrc('[00:10.00][00:20.00]サビ');
  assert.deepEqual(cues.map(c=>c.start),[10,20]);
});
test('拡張子と中身でSRTとLRCを見分ける', () => {
  assert.equal(parseSubtitles('[00:01.00]a\n[00:02.00]b','x.lrc').length,2);
  assert.equal(parseSubtitles('1\n00:00:01,000 --> 00:00:02,000\nhi\n','x.srt')[0].text,'hi');
});
