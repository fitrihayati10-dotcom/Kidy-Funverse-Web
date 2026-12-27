export interface KeyEventRecord {
  char: string;
  timeMs: number;
}

export interface AntiDoubleResult {
  value: string;
  lastKey: KeyEventRecord | null;
  blockedDuplicate: boolean;
}

const DOUBLE_BOUNCE_WINDOW_MS = 65;
const MAX_NAME_LENGTH = 24;

/**
 * Prevents hardware bounce / IME double-insertion when the exact same character
 * is inserted twice at the same position within a tight <65ms hardware bounce window,
 * while preserving natural intentional double letters like "Azzam" or "Ammar".
 */
export function processAntiDoubleInput(
  prevValue: string,
  nextValue: string,
  nowMs: number,
  lastKey: KeyEventRecord | null,
  isComposing = false
): AntiDoubleResult {
  // Strip unsafe control characters, allow letters, spaces, apostrophes, hyphens
  const sanitized = nextValue.replace(/[^\p{L}\p{N}\s'-]/gu, '').slice(0, MAX_NAME_LENGTH);

  // Always allow deletions or unchanged length
  if (sanitized.length <= prevValue.length) {
    return {
      value: sanitized,
      lastKey: null,
      blockedDuplicate: false,
    };
  }

  // If IME tried to append more than 1 identical trailing char at once during rapid entry
  const deltaLen = sanitized.length - prevValue.length;
  if (deltaLen === 2 && sanitized.startsWith(prevValue)) {
    const firstAdded = sanitized[prevValue.length];
    const secondAdded = sanitized[prevValue.length + 1];
    if (firstAdded && firstAdded === secondAdded && isComposing) {
      return {
        value: prevValue + firstAdded,
        lastKey: { char: firstAdded, timeMs: nowMs },
        blockedDuplicate: true,
      };
    }
  }

  if (deltaLen === 1 && sanitized.startsWith(prevValue)) {
    const addedChar = sanitized[prevValue.length];
    if (
      lastKey &&
      addedChar &&
      addedChar === lastKey.char &&
      nowMs - lastKey.timeMs < DOUBLE_BOUNCE_WINDOW_MS
    ) {
      return {
        value: prevValue,
        lastKey,
        blockedDuplicate: true,
      };
    }
    return {
      value: sanitized,
      lastKey: { char: addedChar, timeMs: nowMs },
      blockedDuplicate: false,
    };
  }

  return {
    value: sanitized,
    lastKey: null,
    blockedDuplicate: false,
  };
}
