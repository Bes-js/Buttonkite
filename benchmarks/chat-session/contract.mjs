import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import test from 'node:test';

const candidate = process.argv[2];
if (!candidate) throw new Error('Usage: npm run benchmark -- /path/to/chat-session.mjs');
const { createChatSession } = await import(pathToFileURL(resolve(candidate)));

function setup({ onChange, onAbort } = {}) {
  const requests = [];
  const session = createChatSession({
    onChange,
    transport(callbacks) {
      const request = { ...callbacks, aborts: 0 };
      requests.push(request);
      return () => {
        request.aborts += 1;
        onAbort?.(request);
      };
    },
  });
  return { session, requests };
}

test('preserves the public API and ignores blank and duplicate starts', () => {
  const { session, requests } = setup();
  assert.deepEqual(Object.keys(session).sort(), ['select', 'setDraft', 'snapshot', 'start', 'stop']);
  session.setDraft('  ');
  session.start();
  assert.equal(requests.length, 0);
  session.setDraft('Hello');
  session.start();
  session.start();
  assert.equal(requests.length, 1);
  assert.equal(requests[0].prompt, 'Hello');
});

test('restores independent conversation drafts', () => {
  const { session } = setup();
  session.setDraft('One');
  session.select('second');
  assert.equal(session.snapshot().draft, '');
  session.setDraft('Two');
  session.select('first');
  assert.equal(session.snapshot().draft, 'One');
  session.select('second');
  assert.equal(session.snapshot().draft, 'Two');
});

test('accepts chunks and only the first terminal event', () => {
  const { session, requests } = setup();
  session.setDraft('Hello');
  session.start();
  requests[0].onChunk('Good');
  requests[0].onChunk(' morning');
  requests[0].onComplete();
  requests[0].onChunk(' stale');
  requests[0].onError(new Error('late'));
  assert.deepEqual(session.snapshot(), { conversationId: 'first', draft: 'Hello', reply: 'Good morning', status: 'complete', error: null });
});

test('ignores old events during an abort and after switching threads', () => {
  const states = [];
  const { session, requests } = setup({
    onChange: (state) => states.push(state),
    onAbort: (request) => request.onError(new Error('abort callback')),
  });
  session.setDraft('First');
  session.start();
  session.select('second');
  session.setDraft('Second');
  session.start();
  requests[1].onChunk('current');
  requests[0].onChunk('stale');
  requests[0].onComplete();
  assert.equal(requests[0].aborts, 1);
  assert.equal(requests[1].conversationId, 'second');
  assert.equal(session.snapshot().reply, 'current');
  assert.equal(session.snapshot().status, 'streaming');
  assert.ok(states.every((state) => state.error === null));
});

test('retains partial text on Stop and ignores old events after retry', () => {
  const { session, requests } = setup({ onAbort: (request) => request.onChunk(' ignored') });
  session.setDraft('Hello');
  session.start();
  requests[0].onChunk('partial');
  session.stop();
  assert.equal(session.snapshot().status, 'stopped');
  assert.equal(session.snapshot().reply, 'partial');
  session.start();
  requests[0].onError(new Error('obsolete'));
  requests[1].onChunk('new');
  assert.equal(session.snapshot().status, 'streaming');
  assert.equal(session.snapshot().reply, 'new');
  session.stop();
  assert.deepEqual(requests.map((request) => request.aborts), [1, 1]);
});

test('retains partial text on an active transport error', () => {
  const { session, requests } = setup();
  const error = new Error('network');
  session.setDraft('Hello');
  session.start();
  requests[0].onChunk('partial');
  requests[0].onError(error);
  assert.equal(session.snapshot().status, 'error');
  assert.equal(session.snapshot().error, error);
  assert.equal(session.snapshot().reply, 'partial');
});

test('aborts a run when Stop occurs inside a synchronous chunk callback', () => {
  let aborts = 0;
  const session = createChatSession({
    onChange(state) {
      if (state.status === 'streaming' && state.reply === 'partial') session.stop();
    },
    transport(callbacks) {
      callbacks.onChunk('partial');
      callbacks.onComplete();
      return () => { aborts += 1; };
    },
  });
  session.setDraft('Hello');
  session.start();
  assert.equal(aborts, 1);
  assert.equal(session.snapshot().status, 'stopped');
  assert.equal(session.snapshot().reply, 'partial');
});

test('a synchronous completion cannot replace a newer run’s abort handle', () => {
  const aborted = [];
  let count = 0;
  const session = createChatSession({
    onChange(state) {
      if (state.status === 'complete') session.start();
    },
    transport(callbacks) {
      const run = ++count;
      if (run === 1) callbacks.onComplete();
      return () => { aborted.push(run); };
    },
  });
  session.setDraft('Hello');
  session.start();
  session.stop();
  assert.equal(count, 2);
  assert.deepEqual(aborted, [2]);
});

test('selection during initial notification prevents obsolete transport setup', () => {
  const { session, requests } = setup({
    onChange(state) {
      if (state.status === 'streaming') session.select('second');
    },
  });
  session.setDraft('Hello');
  session.start();
  assert.equal(requests.length, 0);
  assert.equal(session.snapshot().conversationId, 'second');
  assert.equal(session.snapshot().status, 'idle');
});
