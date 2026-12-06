import fs from 'node:fs';

/**
 * Shared hook I/O for both agent runtimes that use this repo's harness:
 * - Antigravity / agy (`.agents/hooks.json`): `{ toolCall: { name, args } }` in, `{ decision, reason }` out.
 * - Claude Code (`.claude/settings.json`): `{ hook_event_name, tool_name, tool_input }` in,
 *   `hookSpecificOutput` / `decision: "block"` out.
 */
export function readStdinJson() {
  try {
    const raw = fs.readFileSync(0, 'utf8').trim();
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function isClaude(input) {
  return typeof input?.hook_event_name === 'string';
}

/** Map either runtime's tool call onto the agy names the guards were written for. */
export function normalizeToolCall(input) {
  if (!isClaude(input)) {
    return { name: String(input?.toolCall?.name || ''), args: input?.toolCall?.args || {} };
  }
  const a = input.tool_input || {};
  switch (input.tool_name) {
    case 'Bash':
      return { name: 'run_command', args: { CommandLine: a.command } };
    case 'Write':
      return { name: 'write_file', args: { Path: a.file_path, Content: a.content } };
    case 'Edit':
      return { name: 'edit_file', args: { Path: a.file_path, Replacement: a.new_string } };
    case 'MultiEdit':
      return {
        name: 'edit_file',
        args: { Path: a.file_path, Replacement: (a.edits || []).map((e) => e.new_string).join('\n') },
      };
    default:
      return { name: String(input.tool_name || ''), args: a };
  }
}

/** PreToolUse verdict: 'allow' | 'ask' | 'deny'. */
export function emitToolDecision(input, decision, reason) {
  if (!isClaude(input)) {
    process.stdout.write(JSON.stringify(reason ? { decision, reason } : { decision }));
    return;
  }
  if (decision === 'allow') return;
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: decision, permissionDecisionReason: reason },
    })
  );
}
