type MessageTree = Record<string, unknown>;

const isPlainObject = (value: unknown): value is MessageTree =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * Deep-merge additional translation messages into an existing message tree.
 */
export const mergeMessages = <T extends MessageTree>(
  target: T,
  additions: MessageTree,
): T => {
  const writable = target as MessageTree;
  for (const [key, value] of Object.entries(additions)) {
    if (isPlainObject(value) && isPlainObject(writable[key])) {
      mergeMessages(writable[key] as MessageTree, value);
    } else {
      writable[key] = value;
    }
  }
  return target;
};
