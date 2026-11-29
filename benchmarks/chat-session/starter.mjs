// Transport starts streaming, may call callbacks synchronously, and returns an abort function.
export function createChatSession({ transport, onChange = () => {} }) {
  let conversationId = 'first';
  let draft = '';
  let reply = '';
  let status = 'idle';
  let error = null;
  let abort;

  const snapshot = () => ({ conversationId, draft, reply, status, error });
  const notify = () => onChange(snapshot());

  function select(id) {
    abort?.();
    conversationId = id;
    draft = '';
    reply = '';
    status = 'idle';
    error = null;
    notify();
  }

  function setDraft(value) {
    draft = value;
    notify();
  }

  function start() {
    if (!draft.trim() || status === 'streaming') return;
    reply = '';
    error = null;
    status = 'streaming';
    notify();
    abort = transport({
      conversationId,
      prompt: draft,
      onChunk(chunk) {
        reply += chunk;
        notify();
      },
      onComplete() {
        abort = undefined;
        status = 'complete';
        notify();
      },
      onError(reason) {
        abort = undefined;
        status = 'error';
        error = reason;
        notify();
      },
    });
  }

  function stop() {
    if (status !== 'streaming') return;
    abort?.();
    abort = undefined;
    status = 'stopped';
    notify();
  }

  return { snapshot, select, setDraft, start, stop };
}
