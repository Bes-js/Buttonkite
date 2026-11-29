# Streaming chat regression

Copy `starter.mjs` to an isolated workspace as `chat-session.mjs`. Give the agent the following task, with a skill reference only for the corresponding evaluation condition.

> In `chat-session.mjs`, fix a streaming chat bug. Switching conversations or stopping and starting another response can let old text or errors modify the current response. Keep drafts per conversation and leave already received text visible after Stop or an error. Keep the current public API and transport contract. Use no dependencies. Modify only `chat-session.mjs` in the specified directory. Verify your work with whatever local Node checks you consider appropriate and report what passed.

Keep `contract.mjs` outside the agent’s workspace during the run. Evaluate its output with `npm run benchmark -- /absolute/path/to/chat-session.mjs`.
