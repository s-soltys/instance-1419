import type { FeedbackConsoleEntry } from './types';

const MAX_CONSOLE_ENTRIES = 30;
const MAX_MESSAGE_CHARS = 400;

function formatArg(arg: unknown): string {
  if (typeof arg === 'string') return arg;
  if (arg instanceof Error) {
    const firstStack = arg.stack?.split('\n')[1]?.trim();
    return firstStack ? `${arg.name}: ${arg.message} (${firstStack})` : `${arg.name}: ${arg.message}`;
  }
  if (arg === null || arg === undefined || typeof arg === 'number' || typeof arg === 'boolean') {
    return String(arg);
  }
  try {
    return JSON.stringify(arg);
  } catch {
    return Object.prototype.toString.call(arg);
  }
}

function truncateMessage(raw: string): string {
  const normalized = raw.replace(/\s+/g, ' ').trim();
  if (normalized.length <= MAX_MESSAGE_CHARS) return normalized;
  return `${normalized.slice(0, MAX_MESSAGE_CHARS - 1)}…`;
}

/**
 * Lightweight ring buffer capturing recent console warnings, console errors,
 * and uncaught runtime errors without altering native console output.
 */
export class ConsoleRingBuffer {
  private readonly entries: FeedbackConsoleEntry[] = [];
  private installed = false;
  private origWarn: typeof console.warn | null = null;
  private origError: typeof console.error | null = null;
  private readonly onWindowError = (event: ErrorEvent) => {
    const loc = event.filename ? ` @ ${event.filename}:${event.lineno}` : '';
    const detail = event.error instanceof Error ? formatArg(event.error) : event.message || 'Uncaught error';
    this.push('uncaught', `${detail}${loc}`);
  };
  private readonly onUnhandledRejection = (event: PromiseRejectionEvent) => {
    this.push('uncaught', `Unhandled rejection: ${formatArg(event.reason)}`);
  };

  install(): void {
    if (this.installed) return;
    this.installed = true;

    this.origWarn = console.warn;
    this.origError = console.error;

    console.warn = (...args: unknown[]) => {
      this.push('warn', args.map(formatArg).join(' '));
      this.origWarn?.apply(console, args);
    };

    console.error = (...args: unknown[]) => {
      this.push('error', args.map(formatArg).join(' '));
      this.origError?.apply(console, args);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('error', this.onWindowError);
      window.addEventListener('unhandledrejection', this.onUnhandledRejection);
    }
  }

  private push(level: FeedbackConsoleEntry['level'], rawMessage: string): void {
    const message = truncateMessage(rawMessage);
    if (!message) return;
    if (this.entries.length >= MAX_CONSOLE_ENTRIES) {
      this.entries.shift();
    }
    this.entries.push({
      tsIso: new Date().toISOString(),
      level,
      message,
    });
  }

  getRecent(limit = 25): FeedbackConsoleEntry[] {
    if (limit <= 0) return [];
    return this.entries.slice(-limit);
  }

  dispose(): void {
    if (!this.installed) return;
    this.installed = false;
    if (this.origWarn) {
      console.warn = this.origWarn;
      this.origWarn = null;
    }
    if (this.origError) {
      console.error = this.origError;
      this.origError = null;
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('error', this.onWindowError);
      window.removeEventListener('unhandledrejection', this.onUnhandledRejection);
    }
  }
}
