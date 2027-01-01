/** Choose the next card after rating. Scheduled cards leave a due-only queue. */
export function nextFlashcardIndex(
  index: number,
  count: number,
  dueOnly: boolean,
  interval: number,
): number {
  const removed = dueOnly && interval > 0;
  const remaining = count - Number(removed);
  return remaining > 0 ? (index + Number(!removed)) % remaining : 0;
}
