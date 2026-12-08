/**
 * Illustrative reconciliation for fictional records. Amounts are integer cents.
 * A repeated reference needs review even if the amounts agree.
 */
function summarizeEvidence(rows) {
  const occurrences = new Map();
  for (const { reference } of rows) {
    occurrences.set(reference, (occurrences.get(reference) ?? 0) + 1);
  }

  return rows.map(({ reference, expectedCents, observedCents }) => {
    if (!reference || occurrences.get(reference) !== 1) {
      return { reference, status: 'Review ID' };
    }

    const validAmounts = Number.isSafeInteger(expectedCents) && Number.isSafeInteger(observedCents);
    const status = validAmounts && expectedCents === observedCents ? 'Matched' : 'Review amount';
    return { reference, status };
  });
}
